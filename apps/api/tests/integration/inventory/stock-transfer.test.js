const {
  test,
  before,
  after,
} = require("node:test");

const assert = require("node:assert/strict");
const crypto = require("node:crypto");

const prisma = require(
  "../../../src/infrastructure/prisma/client"
);

const transferService = require(
  "../../../src/modules/inventory/stock-transfers/services/stock-transfer.service"
);

const {
  assertTestDatabase,
  createInventoryFixture,
  cleanupInventoryFixture,
} = require(
  "./fixtures/inventory.fixture"
);

let fixture;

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
  return prisma.stockBalance.findUniqueOrThrow({
    where: balanceKey(warehouseId),
  });
}

function transferPayload(overrides = {}) {
  return {
    productId: fixture.productId,
    originWarehouseId: fixture.warehouseId,
    destinationWarehouseId:
      fixture.destinationWarehouseId,
    quantity: 30,
    notes: "Teste de transferência",
    ...overrides,
  };
}

async function countMovements(referenceId) {
  return prisma.stockMovement.count({
    where: {
      tenantId: fixture.tenantId,
      referenceType: "TRANSFER",
      referenceId,
    },
  });
}

before(async () => {
  await assertTestDatabase();

  fixture = await createInventoryFixture();

  console.log(
    "Fixture preparada:",
    fixture.tenantId
  );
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

test(
  "Transferência movimenta origem e destino",
  async () => {
    await prepareBalance(
      fixture.warehouseId,
      100
    );

    await prepareBalance(
      fixture.destinationWarehouseId,
      20
    );

    const result = await transferService.create(
      fixture.tenantId,
      transferPayload()
    );

    assert.equal(result.success, true);
    assert.ok(result.referenceId);

    const origin = await getBalance(
      fixture.warehouseId
    );

    const destination = await getBalance(
      fixture.destinationWarehouseId
    );

    assert.equal(Number(origin.quantity), 70);
    assert.equal(Number(destination.quantity), 50);

    assert.equal(
      Number(origin.quantity) +
        Number(destination.quantity),
      120
    );

    assert.equal(
      await countMovements(result.referenceId),
      2
    );

    const movements =
      await prisma.stockMovement.findMany({
        where: {
          tenantId: fixture.tenantId,
          referenceId: result.referenceId,
        },
      });

    assert.deepEqual(
      movements.map((m) => m.type).sort(),
      ["IN", "OUT"]
    );
  }
);

test(
  "Bloqueia transferência com saldo insuficiente",
  async () => {
    await prepareBalance(
      fixture.warehouseId,
      10
    );

    await prepareBalance(
      fixture.destinationWarehouseId,
      20
    );

    const beforeCount =
      await prisma.stockMovement.count({
        where: {
          tenantId: fixture.tenantId,
        },
      });

    await assert.rejects(
      transferService.create(
        fixture.tenantId,
        transferPayload({
          quantity: 50,
        })
      ),
      /Saldo insuficiente|Saldo disponível insuficiente/
    );

    const origin = await getBalance(
      fixture.warehouseId
    );

    const destination = await getBalance(
      fixture.destinationWarehouseId
    );

    assert.equal(Number(origin.quantity), 10);
    assert.equal(Number(destination.quantity), 20);

    const afterCount =
      await prisma.stockMovement.count({
        where: {
          tenantId: fixture.tenantId,
        },
      });

    assert.equal(afterCount, beforeCount);
  }
);

test(
  "Bloqueia transferência entre depósitos iguais",
  async () => {
    await assert.rejects(
      transferService.create(
        fixture.tenantId,
        transferPayload({
          destinationWarehouseId:
            fixture.warehouseId,
        })
      ),
      /depósito de origem deve ser diferente/
    );
  }
);

test(
  "Bloqueia quantidade zero ou negativa",
  async () => {
    for (const quantity of [0, -5]) {
      await assert.rejects(
        transferService.create(
          fixture.tenantId,
          transferPayload({ quantity })
        ),
        /quantidade deve ser maior que zero/
      );
    }
  }
);

test(
  "Bloqueia produto inexistente",
  async () => {
    await assert.rejects(
      transferService.create(
        fixture.tenantId,
        transferPayload({
          productId: crypto.randomUUID(),
        })
      ),
      /Produto inexistente/
    );
  }
);

test(
  "Bloqueia depósito inexistente",
  async () => {
    await assert.rejects(
      transferService.create(
        fixture.tenantId,
        transferPayload({
          destinationWarehouseId:
            crypto.randomUUID(),
        })
      ),
      /Depósito de origem ou destino inválido/
    );
  }
);

test(
  "Preserva estoque reservado",
  async () => {
    await prepareBalance(
      fixture.warehouseId,
      100,
      40
    );

    await prepareBalance(
      fixture.destinationWarehouseId,
      0
    );

    await transferService.create(
      fixture.tenantId,
      transferPayload({
        quantity: 30,
      })
    );

    const origin = await getBalance(
      fixture.warehouseId
    );

    assert.equal(Number(origin.quantity), 70);
    assert.equal(
      Number(origin.reservedQuantity),
      40
    );
    assert.equal(
      Number(origin.availableQuantity),
      30
    );
  }
);

test(
  "Rollback impede entrada quando saída falha",
  async () => {
    await prepareBalance(
      fixture.warehouseId,
      5
    );

    await prepareBalance(
      fixture.destinationWarehouseId,
      10
    );

    const beforeCount =
      await prisma.stockMovement.count({
        where: {
          tenantId: fixture.tenantId,
        },
      });

    await assert.rejects(
      transferService.create(
        fixture.tenantId,
        transferPayload({
          quantity: 20,
        })
      ),
      /Saldo insuficiente|Saldo disponível insuficiente/
    );

    const destination = await getBalance(
      fixture.destinationWarehouseId
    );

    assert.equal(
      Number(destination.quantity),
      10
    );

    const afterCount =
      await prisma.stockMovement.count({
        where: {
          tenantId: fixture.tenantId,
        },
      });

    assert.equal(afterCount, beforeCount);
  }
);