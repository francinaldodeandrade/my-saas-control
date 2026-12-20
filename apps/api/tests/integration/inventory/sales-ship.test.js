const {
  test,
  before,
  after,
  beforeEach,
} = require("node:test");

const assert = require("node:assert/strict");
const crypto = require("node:crypto");

const prisma = require(
  "../../../src/infrastructure/prisma/client"
);

const {
  shipSale,
} = require(
  "../../../src/modules/sales/services/sales-ship.service"
);

const {
  assertTestDatabase,
  createInventoryFixture,
  cleanupInventoryFixture,
} = require(
  "./fixtures/inventory.fixture"
);

let fixture;
let sequence = 0;

function balanceKey(warehouseId) {
  return {
    tenantId_productId_warehouseId: {
      tenantId: fixture.tenantId,
      productId: fixture.productId,
      warehouseId,
    },
  };
}

async function prepareBalance(
  warehouseId,
  quantity,
  reservedQuantity = 0
) {
  return prisma.stockBalance.upsert({
    where: balanceKey(warehouseId),

    create: {
      tenantId: fixture.tenantId,
      productId: fixture.productId,
      warehouseId,
      quantity,
      reservedQuantity,
      availableQuantity:
        quantity - reservedQuantity,
    },

    update: {
      quantity,
      reservedQuantity,
      availableQuantity:
        quantity - reservedQuantity,
    },
  });
}

async function getBalance(warehouseId) {
  return prisma.stockBalance.findUnique({
    where: balanceKey(warehouseId),
  });
}

async function createSalesOrder({
  status = "APPROVED",
  quantity = 10,
  unitPrice = 30,
} = {}) {
  sequence++;

  return prisma.salesOrder.create({
    data: {
      tenantId: fixture.tenantId,
      sequence,
      code: `SO-TEST-${sequence}`,
      customerId: fixture.customerId,
      status,
      totalAmount: quantity * unitPrice,

      items: {
        create: [
          {
            productId: fixture.productId,
            quantity,
            unitPrice,
            totalPrice: quantity * unitPrice,
          },
        ],
      },
    },

    include: {
      items: true,
    },
  });
}

function payload(order) {
  return {
    tenantId: fixture.tenantId,
    salesOrderId: order.id,
    referenceType: "SALES_ORDER",
    referenceId: order.id,
  };
}

async function getMovements(orderId) {
  return prisma.stockMovement.findMany({
    where: {
      tenantId: fixture.tenantId,
      referenceType: "SALES_ORDER",
      referenceId: orderId,
    },
  });
}

async function getOrder(orderId) {
  return prisma.salesOrder.findUnique({
    where: {
      id: orderId,
    },
  });
}

before(async () => {
  await assertTestDatabase();

  fixture = await createInventoryFixture();

  console.log(
    "Fixture de expedição criada:",
    fixture.tenantId
  );
});

beforeEach(async () => {
  await prisma.stockMovement.deleteMany({
    where: {
      tenantId: fixture.tenantId,
    },
  });

  await prisma.stockBalance.deleteMany({
    where: {
      tenantId: fixture.tenantId,
    },
  });
});

after(async () => {
  try {
    if (fixture) {
      await cleanupInventoryFixture(fixture);
      console.log("Fixture removida.");
    }
  } finally {
    await prisma.$disconnect();
  }
});

test("Expede pedido aprovado", async () => {
  await prepareBalance(
    fixture.destinationWarehouseId,
    100
  );

  const order = await createSalesOrder();

  const result = await shipSale(payload(order));

  assert.equal(result.success, true);
  assert.equal(result.status, "SHIPPED");

  const updated = await getOrder(order.id);

  assert.equal(updated.status, "SHIPPED");
});

test("Expedição cria movimentação OUT", async () => {
  await prepareBalance(
    fixture.destinationWarehouseId,
    100
  );

  const order = await createSalesOrder({
    quantity: 15,
  });

  await shipSale(payload(order));

  const movements = await getMovements(order.id);

  assert.equal(movements.length, 1);
  assert.equal(movements[0].type, "OUT");
  assert.equal(Number(movements[0].quantity), 15);
  assert.equal(movements[0].productId, fixture.productId);
});

test("Expedição reduz StockBalance", async () => {
  await prepareBalance(
    fixture.destinationWarehouseId,
    100
  );

  const order = await createSalesOrder({
    quantity: 20,
  });

  await shipSale(payload(order));

  const balance = await getBalance(
    fixture.destinationWarehouseId
  );

  assert.ok(balance);
  assert.equal(Number(balance.quantity), 80);
  assert.equal(Number(balance.availableQuantity), 80);
});

test("Reprocessamento não duplica saída", async () => {
  await prepareBalance(
    fixture.destinationWarehouseId,
    100
  );

  const order = await createSalesOrder({
    quantity: 10,
  });

  await shipSale(payload(order));

  const second = await shipSale(payload(order));

  assert.equal(second.alreadyShipped, true);

  const movements = await getMovements(order.id);

  assert.equal(movements.length, 1);

  const balance = await getBalance(
    fixture.destinationWarehouseId
  );

  assert.equal(Number(balance.quantity), 90);
});

test("Saldo insuficiente bloqueia expedição", async () => {
  await prepareBalance(
    fixture.destinationWarehouseId,
    5
  );

  const order = await createSalesOrder({
    quantity: 20,
  });

  await assert.rejects(
    shipSale(payload(order)),
    /Saldo insuficiente|Saldo disponível insuficiente/
  );

  const movements = await getMovements(order.id);

  assert.equal(movements.length, 0);

  const updated = await getOrder(order.id);

  assert.equal(updated.status, "APPROVED");

  const balance = await getBalance(
    fixture.destinationWarehouseId
  );

  assert.equal(Number(balance.quantity), 5);
});

test("Pedido DRAFT não pode ser expedido", async () => {
  await prepareBalance(
    fixture.destinationWarehouseId,
    100
  );

  const order = await createSalesOrder({
    status: "DRAFT",
  });

  await assert.rejects(
    shipSale(payload(order)),
    /Somente pedidos aprovados/
  );

  const movements = await getMovements(order.id);

  assert.equal(movements.length, 0);
});

test("Pedido cancelado não pode ser expedido", async () => {
  await prepareBalance(
    fixture.destinationWarehouseId,
    100
  );

  const order = await createSalesOrder({
    status: "CANCELED",
  });

  await assert.rejects(
    shipSale(payload(order)),
    /Somente pedidos aprovados/
  );

  const movements = await getMovements(order.id);

  assert.equal(movements.length, 0);
});

test("Quantidade inválida provoca rollback", async () => {
  await prepareBalance(
    fixture.destinationWarehouseId,
    100
  );

  const order = await createSalesOrder({
    quantity: 10,
  });

  await prisma.salesOrderItem.update({
    where: {
      id: order.items[0].id,
    },
    data: {
      quantity: 0,
    },
  });

  await assert.rejects(
    shipSale(payload(order)),
    /Quantidade inválida/
  );

  const movements = await getMovements(order.id);

  assert.equal(movements.length, 0);

  const updated = await getOrder(order.id);

  assert.equal(updated.status, "APPROVED");
});

test("Pedido sem itens não pode ser expedido", async () => {
  await prepareBalance(
    fixture.destinationWarehouseId,
    100
  );

  const order = await createSalesOrder();

  await prisma.salesOrderItem.deleteMany({
    where: {
      salesOrderId: order.id,
    },
  });

  await assert.rejects(
    shipSale(payload(order)),
    /Pedido de venda não possui itens/
  );

  const movements = await getMovements(order.id);

  assert.equal(movements.length, 0);
});

test("Produto inexistente bloqueia expedição", async () => {
  await prepareBalance(
    fixture.destinationWarehouseId,
    100
  );

  const order = await createSalesOrder();

  // Testa a proteção de tenant sem alterar
  // a chave estrangeira do item existente.
  await assert.rejects(
    shipSale({
      ...payload(order),
      tenantId: crypto.randomUUID(),
    }),
    /Pedido de venda não encontrado/
  );

  const movements = await getMovements(order.id);

  assert.equal(movements.length, 0);
});