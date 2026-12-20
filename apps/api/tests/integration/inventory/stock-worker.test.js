const { test, before, after } = require("node:test");
const assert = require("node:assert/strict");
const crypto = require("node:crypto");
const { Queue, Worker, QueueEvents } = require("bullmq");
const IORedis = require("ioredis");

const prisma = require("../../../src/infrastructure/prisma/client");
const { receivePurchase } = require("../../../src/modules/purchasing/services/purchase-receive.service");
const { shipSale } = require("../../../src/modules/sales/services/sales-ship.service");
const {
  assertTestDatabase,
  createInventoryFixture,
  cleanupInventoryFixture,
} = require("./fixtures/inventory.fixture");

let fixture;
let queue;
let worker;
let events;
let redis;
let queueName;
let sequence = 0;

function testRedisConnection() {
  if (process.env.ALLOW_INVENTORY_TESTS !== "YES") {
    throw new Error("ALLOW_INVENTORY_TESTS=YES obrigatorio");
  }
  const raw = process.env.TEST_REDIS_URL;
  if (!raw) throw new Error("TEST_REDIS_URL obrigatoria; use Redis isolado");
  const url = new URL(raw);
  const db = Number(url.pathname.replace("/", ""));
  if (!Number.isInteger(db) || db < 1 || db > 15) {
    throw new Error("TEST_REDIS_URL deve apontar explicitamente para DB 1..15, nunca DB 0");
  }
  if (!["redis:", "rediss:"].includes(url.protocol)) {
    throw new Error("Protocolo Redis invalido");
  }
  return raw;
}

function key(warehouseId) {
  return {
    tenantId_productId_warehouseId: {
      tenantId: fixture.tenantId,
      productId: fixture.productId,
      warehouseId,
    },
  };
}

async function makePurchase(status = "APPROVED", quantity = 10) {
  sequence++;
  return prisma.purchaseOrder.create({
    data: {
      tenantId: fixture.tenantId,
      sequence,
      code: `PO-WORKER-${sequence}`,
      supplierId: fixture.supplierId,
      status,
      totalAmount: quantity * 10,
      items: {
        create: [{
          productId: fixture.productId,
          quantity,
          unitPrice: 10,
          totalPrice: quantity * 10,
        }],
      },
    },
  });
}

async function makeSale(quantity = 4) {
  sequence++;
  return prisma.salesOrder.create({
    data: {
      tenantId: fixture.tenantId,
      sequence,
      code: `SO-WORKER-${sequence}`,
      customerId: fixture.customerId,
      status: "APPROVED",
      totalAmount: quantity * 20,
      items: {
        create: [{
          productId: fixture.productId,
          quantity,
          unitPrice: 20,
          totalPrice: quantity * 20,
        }],
      },
    },
  });
}

async function enqueue(name, referenceId, idField) {
  const job = await queue.add(name, {
    tenantId: fixture.tenantId,
    [idField]: referenceId,
    referenceType: name === "purchase-receive" ? "PURCHASE_ORDER" : "SALES_ORDER",
    referenceId,
  }, { attempts: 1, removeOnComplete: false, removeOnFail: false });
  return job.waitUntilFinished(events, 15000);
}

before(async () => {
  // Confirmar DB antes de abrir Redis ou criar registros.
  await assertTestDatabase();
  const redisUrl = testRedisConnection();
  fixture = await createInventoryFixture();
  if (!fixture.supplierId || !fixture.customerId) {
    throw new Error("Fixture precisa retornar supplierId e customerId");
  }
  queueName = `stock-integration-${crypto.randomUUID()}`;
  redis = new IORedis(redisUrl, { maxRetriesPerRequest: null });
  queue = new Queue(queueName, { connection: redis });
  events = new QueueEvents(queueName, { connection: redis });
  await events.waitUntilReady();

  // Replica o processamento e a idempotencia do stock.worker.js,
  // mas NAO importa/inicia o worker de producao.
  worker = new Worker(queueName, async (job) => {
    const { tenantId, referenceType, referenceId } = job.data;
    const unique = { queue_referenceType_referenceId: {
      queue: "stock", referenceType, referenceId,
    } };
    const processed = await prisma.jobExecution.findUnique({ where: unique });
    if (processed) return { alreadyProcessed: true };
    let result;
    if (job.name === "purchase-receive") {
      result = await receivePurchase(job.data);
    } else if (job.name === "sales-ship") {
      result = await shipSale(job.data);
    } else {
      throw new Error(`Job desconhecido: ${job.name}`);
    }
    await prisma.jobExecution.create({ data: {
      tenantId, queue: "stock", referenceType, referenceId,
    } });
    return result;
  }, { connection: redis, concurrency: 1 });
  worker.on("error", (error) => console.error("Worker de teste:", error));
  await worker.waitUntilReady();
});

after(async () => {
  try {
    if (worker) await worker.close();
    if (events) await events.close();
    if (queue) {
      await queue.obliterate({ force: true });
      await queue.close();
    }
    if (redis) await redis.quit();
    if (fixture) await cleanupInventoryFixture(fixture);
  } finally {
    await prisma.$disconnect();
  }
});

test("Worker recebe compra, atualiza saldo e registra execucao", async () => {
  const order = await makePurchase();
  await enqueue("purchase-receive", order.id, "purchaseOrderId");
  const updated = await prisma.purchaseOrder.findUnique({ where: { id: order.id } });
  assert.equal(updated.status, "RECEIVED");
  const balance = await prisma.stockBalance.findFirst({
    where: { tenantId: fixture.tenantId, productId: fixture.productId },
  });
  assert.equal(Number(balance.quantity), 10);
  const count = await prisma.stockMovement.count({
    where: { tenantId: fixture.tenantId, referenceId: order.id },
  });
  assert.equal(count, 1);
  const execution = await prisma.jobExecution.findUnique({ where: {
    queue_referenceType_referenceId: {
      queue: "stock", referenceType: "PURCHASE_ORDER", referenceId: order.id,
    },
  } });
  assert.ok(execution);
});

test("Job repetido nao duplica entrada", async () => {
  const order = await makePurchase();
  await enqueue("purchase-receive", order.id, "purchaseOrderId");
  const result = await enqueue("purchase-receive", order.id, "purchaseOrderId");
  assert.equal(result.alreadyProcessed, true);
  const count = await prisma.stockMovement.count({
    where: { tenantId: fixture.tenantId, referenceId: order.id },
  });
  assert.equal(count, 1);
});

test("Pedido DRAFT falha sem movimentar estoque", async () => {
  const order = await makePurchase("DRAFT");
  await assert.rejects(
    enqueue("purchase-receive", order.id, "purchaseOrderId"),
    /Somente pedidos aprovados/
  );
  assert.equal(await prisma.stockMovement.count({
    where: { tenantId: fixture.tenantId, referenceId: order.id },
  }), 0);
  assert.equal(await prisma.jobExecution.count({
    where: { tenantId: fixture.tenantId, referenceId: order.id },
  }), 0);
});

test("Worker expede venda e reduz saldo", async () => {
  // O servico atual escolhe o deposito ativo de menor codigo.
  const warehouse = await prisma.warehouse.findFirst({
    where: { tenantId: fixture.tenantId, active: true },
    orderBy: { code: "asc" },
  });
  await prisma.stockBalance.upsert({
    where: key(warehouse.id),
    create: {
      tenantId: fixture.tenantId, productId: fixture.productId,
      warehouseId: warehouse.id, quantity: 20,
      reservedQuantity: 0, availableQuantity: 20,
    },
    update: { quantity: 20, reservedQuantity: 0, availableQuantity: 20 },
  });
  const order = await makeSale(4);
  await enqueue("sales-ship", order.id, "salesOrderId");
  const updated = await prisma.salesOrder.findUnique({ where: { id: order.id } });
  assert.equal(updated.status, "SHIPPED");
  const balance = await prisma.stockBalance.findUnique({ where: key(warehouse.id) });
  assert.equal(Number(balance.quantity), 16);
  assert.equal(await prisma.stockMovement.count({
    where: { tenantId: fixture.tenantId, referenceId: order.id },
  }), 1);
});
// criado