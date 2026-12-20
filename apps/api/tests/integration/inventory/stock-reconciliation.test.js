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
  registerMovement,
} = require(
  "../../../src/modules/inventory/stock-movements/services/stock-ledger.service"
);

const {
  calculateBalances,
  previewReconciliation,
  reconcileBalances,
} = require(
  "../../../src/modules/inventory/stock-balance/services/stock-balance-reconciliation.service"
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

async function getBalance(warehouseId) {
  return prisma.stockBalance.findUnique({
    where: balanceKey(warehouseId),
  });
}

async function register(
  type,
  quantity,
  warehouseId = fixture.warehouseId
) {
  return prisma.$transaction(async (tx) => {
    return registerMovement(tx, {
      tenantId: fixture.tenantId,
      productId: fixture.productId,
      warehouseId,
      type,
      quantity,
      referenceType: "RECONCILIATION_TEST",
      notes: "Teste de reconciliação",
    });
  });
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

before(async () => {
  await assertTestDatabase();

  fixture = await createInventoryFixture();

  console.log(
    "Fixture de reconciliação criada:",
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

      console.log(
        "Fixture de reconciliação removida."
      );
    }
  } finally {
    await prisma.$disconnect();
  }
});

/**
 * TESTE 1
 *
 * Verifica se o histórico corresponde
 * ao saldo consolidado.
 */
test(
  "Histórico corresponde ao StockBalance",
  async () => {
    await register("IN", 100);
    await register("OUT", 30);
    await register("ADJUSTMENT", -10);

    const calculated =
      await calculateBalances(fixture.tenantId);

    const expected = calculated.find(
      (item) =>
        item.productId === fixture.productId &&
        item.warehouseId === fixture.warehouseId
    );

    assert.ok(expected);

    assert.equal(
      Number(expected.quantity),
      60
    );

    const balance = await getBalance(
      fixture.warehouseId
    );

    assert.equal(
      Number(balance.quantity),
      60
    );

    const preview =
      await previewReconciliation(fixture.tenantId);

    assert.equal(
      preview.differencesCount,
      0
    );
  }
);

/**
 * TESTE 2
 *
 * Detecta saldo consolidado divergente.
 */
test(
  "Detecta divergência no saldo",
  async () => {
    await register("IN", 100);

    // Simula uma inconsistência no saldo.
    await prisma.stockBalance.update({
      where: balanceKey(fixture.warehouseId),

      data: {
        quantity: 80,
        availableQuantity: 80,
      },
    });

    const preview =
      await previewReconciliation(fixture.tenantId);

    assert.equal(
      preview.differencesCount,
      1
    );

    const difference =
      preview.differences[0];

    assert.equal(
      difference.currentQuantity,
      80
    );

    assert.equal(
      difference.expectedQuantity,
      100
    );

    assert.equal(
      difference.difference,
      20
    );

    // Preview não deve modificar o banco.
    const balance = await getBalance(
      fixture.warehouseId
    );

    assert.equal(
      Number(balance.quantity),
      80
    );
  }
);

/**
 * TESTE 3
 *
 * Reconciliação corrige divergência.
 */
test(
  "Reconciliação corrige saldo divergente",
  async () => {
    await register("IN", 100);
    await register("OUT", 25);

    // Saldo histórico correto: 75.
    // Simulamos um saldo incorreto: 50.
    await prisma.stockBalance.update({
      where: balanceKey(fixture.warehouseId),

      data: {
        quantity: 50,
        availableQuantity: 50,
      },
    });

    const before =
      await previewReconciliation(fixture.tenantId);

    assert.equal(
      before.differencesCount,
      1
    );

    const result =
      await reconcileBalances(
        fixture.tenantId,
        {
          dryRun: false,
        }
      );

    assert.equal(
      result.success,
      true
    );

    const balance = await getBalance(
      fixture.warehouseId
    );

    assert.equal(
      Number(balance.quantity),
      75
    );

    assert.equal(
      Number(balance.availableQuantity),
      75
    );

    const after =
      await previewReconciliation(fixture.tenantId);

    assert.equal(
      after.differencesCount,
      0
    );
  }
);

/**
 * TESTE 4
 *
 * Reconciliação preserva reservas.
 */
test(
  "Reconciliação preserva quantidade reservada",
  async () => {
    await register("IN", 100);

    await prepareBalance(
      fixture.warehouseId,
      80,
      20
    );

    const result =
      await reconcileBalances(
        fixture.tenantId,
        {
          dryRun: false,
        }
      );

    assert.equal(
      result.success,
      true
    );

    const balance = await getBalance(
      fixture.warehouseId
    );

    assert.equal(
      Number(balance.quantity),
      100
    );

    assert.equal(
      Number(balance.reservedQuantity),
      20
    );

    assert.equal(
      Number(balance.availableQuantity),
      80
    );

    const preview =
      await previewReconciliation(fixture.tenantId);

    assert.equal(
      preview.differencesCount,
      0
    );
  }
);

/**
 * TESTE 5
 *
 * Transferência mantém saldo total.
 */
test(
  "Reconciliação considera transferências",
  async () => {
    await register(
      "IN",
      100,
      fixture.warehouseId
    );

    await register(
      "OUT",
      30,
      fixture.warehouseId
    );

    await register(
      "IN",
      30,
      fixture.destinationWarehouseId
    );

    const origin = await getBalance(
      fixture.warehouseId
    );

    const destination = await getBalance(
      fixture.destinationWarehouseId
    );

    assert.equal(
      Number(origin.quantity),
      70
    );

    assert.equal(
      Number(destination.quantity),
      30
    );

    assert.equal(
      Number(origin.quantity) +
        Number(destination.quantity),
      100
    );

    const preview =
      await previewReconciliation(fixture.tenantId);

    assert.equal(
      preview.differencesCount,
      0
    );
  }
);

/**
 * TESTE 6
 *
 * Reconciliação cria saldo inexistente.
 */
test(
  "Reconciliação recria saldo ausente",
  async () => {
    await register("IN", 50);

    // Remove apenas o saldo consolidado.
    // Mantém o histórico de movimentações.
    await prisma.stockBalance.delete({
      where: balanceKey(fixture.warehouseId),
    });

    const missing = await getBalance(
      fixture.warehouseId
    );

    assert.equal(missing, null);

    const preview =
      await previewReconciliation(fixture.tenantId);

    assert.equal(
      preview.differencesCount,
      1
    );

    const result =
      await reconcileBalances(
        fixture.tenantId,
        {
          dryRun: false,
        }
      );

    assert.equal(
      result.success,
      true
    );

    const balance = await getBalance(
      fixture.warehouseId
    );

    assert.ok(balance);

    assert.equal(
      Number(balance.quantity),
      50
    );

    const after =
      await previewReconciliation(fixture.tenantId);

    assert.equal(
      after.differencesCount,
      0
    );
  }
);

/**
 * TESTE 7
 *
 * Verifica se a reconciliação
 * não duplica movimentações.
 */
test(
  "Reconciliação não duplica histórico",
  async () => {
    await register("IN", 100);
    await register("OUT", 20);

    const before =
      await prisma.stockMovement.count({
        where: {
          tenantId: fixture.tenantId,
        },
      });

    await reconcileBalances(
      fixture.tenantId,
      {
        dryRun: false,
      }
    );

    const after =
      await prisma.stockMovement.count({
        where: {
          tenantId: fixture.tenantId,
        },
      });

    assert.equal(before, 2);
    assert.equal(after, before);
  }
);

/**
 * TESTE 8
 *
 * Reconciliação repetida mantém saldo.
 */
test(
  "Reconciliação é repetível sem duplicar saldo",
  async () => {
    await register("IN", 100);
    await register("OUT", 40);

    await reconcileBalances(
      fixture.tenantId,
      {
        dryRun: false,
      }
    );

    const first = await getBalance(
      fixture.warehouseId
    );

    await reconcileBalances(
      fixture.tenantId,
      {
        dryRun: false,
      }
    );

    const second = await getBalance(
      fixture.warehouseId
    );

    assert.equal(
      Number(first.quantity),
      60
    );

    assert.equal(
      Number(second.quantity),
      60
    );

    const preview =
      await previewReconciliation(fixture.tenantId);

    assert.equal(
      preview.differencesCount,
      0
    );
  }
);