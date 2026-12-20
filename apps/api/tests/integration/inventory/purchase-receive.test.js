const {
  test,
  before,
  after,
  beforeEach,
} = require("node:test");

const assert = require("node:assert/strict");

const prisma = require(
  "../../../src/infrastructure/prisma/client"
);

const {
  receivePurchase,
} = require(
  "../../../src/modules/purchasing/services/purchase-receive.service"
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

async function getBalance(warehouseId) {
  return prisma.stockBalance.findUnique({
    where: balanceKey(warehouseId),
  });
}

async function createPurchaseOrder({
  status = "APPROVED",
  quantity = 10,
  unitPrice = 25,
} = {}) {
  sequence++;

  return prisma.purchaseOrder.create({
    data: {
      tenantId: fixture.tenantId,
      sequence,
      code: `PO-TEST-${sequence}`,
      supplierId: fixture.supplierId,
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
    purchaseOrderId: order.id,
    referenceType: "PURCHASE_ORDER",
    referenceId: order.id,
  };
}

async function getMovements(orderId) {
  return prisma.stockMovement.findMany({
    where: {
      tenantId: fixture.tenantId,
      referenceType: "PURCHASE_ORDER",
      referenceId: orderId,
    },
  });
}

async function getOrder(orderId) {
  return prisma.purchaseOrder.findUnique({
    where: {
      id: orderId,
    },
  });
}

before(async () => {
  await assertTestDatabase();

  fixture = await createInventoryFixture();

  console.log(
    "Fixture de recebimento criada:",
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
    }
  } finally {
    await prisma.$disconnect();
  }
});

/**
 * TESTE 1
 * Recebimento de pedido aprovado.
 */
test(
  "Recebe pedido aprovado",
  async () => {
    const order = await createPurchaseOrder();

    const result = await receivePurchase(
      payload(order)
    );

    assert.equal(result.success, true);
    assert.equal(result.status, "RECEIVED");

    const updated = await getOrder(order.id);

    assert.equal(updated.status, "RECEIVED");
  }
);

/**
 * TESTE 2
 * Entrada de estoque.
 */
test(
  "Recebimento cria movimentação IN",
  async () => {
    const order = await createPurchaseOrder({
      quantity: 15,
    });

    await receivePurchase(payload(order));

    const movements = await getMovements(order.id);

    assert.equal(movements.length, 1);

    assert.equal(movements[0].type, "IN");

    assert.equal(
      Number(movements[0].quantity),
      15
    );

    assert.equal(
      movements[0].productId,
      fixture.productId
    );
  }
);

/**
 * TESTE 3
 * Atualização do saldo.
 */
test(
  "Recebimento atualiza StockBalance",
  async () => {
    const order = await createPurchaseOrder({
      quantity: 20,
    });

    await receivePurchase(payload(order));

    const balance = await getBalance(
      fixture.destinationWarehouseId
    );

    assert.ok(balance);

    assert.equal(
      Number(balance.quantity),
      20
    );

    assert.equal(
      Number(balance.availableQuantity),
      20
    );
  }
);

/**
 * TESTE 4
 * Proteção contra duplicidade.
 */
test(
  "Reprocessamento não duplica estoque",
  async () => {
    const order = await createPurchaseOrder({
      quantity: 10,
    });

    await receivePurchase(payload(order));

    const second = await receivePurchase(
      payload(order)
    );

    assert.equal(second.alreadyReceived, true);

    const movements = await getMovements(order.id);

    assert.equal(movements.length, 1);

    const balance = await getBalance(
      fixture.destinationWarehouseId
    );

    assert.equal(
      Number(balance.quantity),
      10
    );
  }
);

/**
 * TESTE 5
 * Pedido em rascunho.
 */
test(
  "Bloqueia recebimento de pedido DRAFT",
  async () => {
    const order = await createPurchaseOrder({
      status: "DRAFT",
    });

    await assert.rejects(
      receivePurchase(payload(order)),
      /Somente pedidos aprovados/
    );

    const movements = await getMovements(order.id);

    assert.equal(movements.length, 0);

    const updated = await getOrder(order.id);

    assert.equal(updated.status, "DRAFT");
  }
);

/**
 * TESTE 6
 * Pedido cancelado.
 */
test(
  "Bloqueia recebimento de pedido cancelado",
  async () => {
    const order = await createPurchaseOrder({
      status: "CANCELED",
    });

    await assert.rejects(
      receivePurchase(payload(order)),
      /Somente pedidos aprovados/
    );

    const movements = await getMovements(order.id);

    assert.equal(movements.length, 0);
  }
);

/**
 * TESTE 7
 * Quantidade inválida.
 */
test(
  "Quantidade inválida provoca rollback",
  async () => {
    const order = await createPurchaseOrder({
      quantity: 10,
    });

    await prisma.purchaseItem.update({
      where: {
        id: order.items[0].id,
      },

      data: {
        quantity: 0,
      },
    });

    await assert.rejects(
      receivePurchase(payload(order)),
      /Quantidade inválida/
    );

    const movements = await getMovements(order.id);

    assert.equal(movements.length, 0);

    const updated = await getOrder(order.id);

    assert.equal(updated.status, "APPROVED");
  }
);

/**
 * TESTE 8
 * Pedido sem itens.
 */
test(
  "Bloqueia pedido sem itens",
  async () => {
    const order = await createPurchaseOrder();

    await prisma.purchaseItem.deleteMany({
      where: {
        purchaseOrderId: order.id,
      },
    });

    await assert.rejects(
      receivePurchase(payload(order)),
      /Pedido não possui itens/
    );

    const movements = await getMovements(order.id);

    assert.equal(movements.length, 0);
  }
);