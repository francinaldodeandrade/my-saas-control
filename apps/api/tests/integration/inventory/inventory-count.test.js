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

const inventoryService = require(
  "../../../src/modules/inventory/inventory-counts/services/inventory-count.service"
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

async function getInventoryMovements() {
  return prisma.stockMovement.findMany({
    where: {
      tenantId: fixture.tenantId,
      referenceType: "INVENTORY",
    },
  });
}

function payload(overrides = {}) {
  return {
    productId: fixture.productId,
    warehouseId: fixture.warehouseId,
    physicalQuantity: 100,
    notes: "Contagem física de teste",
    ...overrides,
  };
}

before(async () => {
  await assertTestDatabase();

  fixture = await createInventoryFixture();

  console.log(
    "Fixture de inventário criada:",
    fixture.tenantId
  );
});

beforeEach(async () => {
  // Isola cada cenário dos movimentos anteriores.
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

      console.log(
        "Fixture de inventário removida."
      );
    }
  } finally {
    await prisma.$disconnect();
  }
});

test(
  "Contagem igual ao saldo não gera ajuste",
  async () => {
    await prepareBalance(
      fixture.warehouseId,
      100
    );

    const result = await inventoryService.create(
      fixture.tenantId,
      payload({
        physicalQuantity: 100,
      })
    );

    assert.equal(result.success, true);
    assert.equal(result.adjusted, false);
    assert.equal(result.difference, 0);

    const balance = await getBalance(
      fixture.warehouseId
    );

    assert.equal(Number(balance.quantity), 100);

    const movements = await getInventoryMovements();

    assert.equal(movements.length, 0);
  }
);

test(
  "Contagem superior gera ajuste positivo",
  async () => {
    await prepareBalance(
      fixture.warehouseId,
      100
    );

    const result = await inventoryService.create(
      fixture.tenantId,
      payload({
        physicalQuantity: 120,
      })
    );

    assert.equal(result.success, true);
    assert.equal(result.adjusted, true);
    assert.equal(result.difference, 20);

    const balance = await getBalance(
      fixture.warehouseId
    );

    assert.equal(Number(balance.quantity), 120);
    assert.equal(Number(balance.availableQuantity), 120);

    const movements = await getInventoryMovements();

    assert.equal(movements.length, 1);
    assert.equal(movements[0].type, "ADJUSTMENT");
    assert.equal(Number(movements[0].quantity), 20);
  }
);

test(
  "Contagem inferior gera ajuste negativo",
  async () => {
    await prepareBalance(
      fixture.warehouseId,
      100
    );

    const result = await inventoryService.create(
      fixture.tenantId,
      payload({
        physicalQuantity: 85,
      })
    );

    assert.equal(result.success, true);
    assert.equal(result.adjusted, true);
    assert.equal(result.difference, -15);

    const balance = await getBalance(
      fixture.warehouseId
    );

    assert.equal(Number(balance.quantity), 85);
    assert.equal(Number(balance.availableQuantity), 85);

    const movements = await getInventoryMovements();

    assert.equal(movements.length, 1);
    assert.equal(movements[0].type, "ADJUSTMENT");
    assert.equal(Number(movements[0].quantity), -15);
  }
);

test(
  "Bloqueia contagem inferior ao reservado",
  async () => {
    await prepareBalance(
      fixture.warehouseId,
      100,
      40
    );

    await assert.rejects(
      inventoryService.create(
        fixture.tenantId,
        payload({
          physicalQuantity: 30,
        })
      ),
      /inferior ao estoque reservado/
    );

    const balance = await getBalance(
      fixture.warehouseId
    );

    assert.equal(Number(balance.quantity), 100);
    assert.equal(Number(balance.reservedQuantity), 40);

    const movements = await getInventoryMovements();

    assert.equal(movements.length, 0);
  }
);

test(
  "Permite contagem física zero sem reservas",
  async () => {
    await prepareBalance(
      fixture.warehouseId,
      20
    );

    const result = await inventoryService.create(
      fixture.tenantId,
      payload({
        physicalQuantity: 0,
      })
    );

    assert.equal(result.adjusted, true);
    assert.equal(result.difference, -20);

    const balance = await getBalance(
      fixture.warehouseId
    );

    assert.equal(Number(balance.quantity), 0);
    assert.equal(Number(balance.availableQuantity), 0);
  }
);

test(
  "Bloqueia quantidade física negativa",
  async () => {
    await assert.rejects(
      inventoryService.create(
        fixture.tenantId,
        payload({
          physicalQuantity: -5,
        })
      ),
      /Quantidade física inválida/
    );
  }
);

test(
  "Bloqueia produto inexistente",
  async () => {
    await assert.rejects(
      inventoryService.create(
        fixture.tenantId,
        payload({
          productId: crypto.randomUUID(),
        })
      ),
      /Produto inexistente/
    );
  }
);

test(
  "Inventário considera somente o depósito selecionado",
  async () => {
    await prepareBalance(
      fixture.warehouseId,
      100
    );

    await prepareBalance(
      fixture.destinationWarehouseId,
      50
    );

    const result = await inventoryService.create(
      fixture.tenantId,
      payload({
        physicalQuantity: 90,
      })
    );

    assert.equal(result.systemQuantity, 100);
    assert.equal(result.difference, -10);

    const origin = await getBalance(
      fixture.warehouseId
    );

    const destination = await getBalance(
      fixture.destinationWarehouseId
    );

    assert.equal(Number(origin.quantity), 90);
    assert.equal(Number(destination.quantity), 50);
  }
);