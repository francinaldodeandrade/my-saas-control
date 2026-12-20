const {
  test,
  before,
  after,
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
  applyBalanceChange,
} = require(
  "../../../src/modules/inventory/stock-balance/services/stock-balance.engine"
);

const {
  assertTestDatabase,
  createInventoryFixture,
  cleanupInventoryFixture,
} = require(
  "./fixtures/inventory.fixture"
);

let fixture;

const ROLLBACK_MESSAGE =
  "__INVENTORY_TEST_ROLLBACK__";

/**
 * Executa uma operação em uma transação
 * e força rollback ao final.
 *
 * Nenhuma alteração do teste é persistida.
 */
async function withRollback(callback) {
  let result;

  try {
    await prisma.$transaction(
      async (tx) => {
        result = await callback(tx);

        throw new Error(ROLLBACK_MESSAGE);
      },
      {
        timeout: 20000,
        maxWait: 10000,
      }
    );
  } catch (error) {
    if (error.message !== ROLLBACK_MESSAGE) {
      throw error;
    }
  }

  return result;
}

/**
 * Monta a chave única do saldo.
 */
function balanceKey(warehouseId) {
  return {
    tenantId_productId_warehouseId: {
      tenantId: fixture.tenantId,
      productId: fixture.productId,
      warehouseId,
    },
  };
}

/**
 * Prepara um saldo inicial para cada teste.
 */
async function prepareBalance(
  tx,
  warehouseId,
  quantity = 100,
  reservedQuantity = 0
) {
  return tx.stockBalance.upsert({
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

/**
 * Consulta o saldo de um depósito.
 */
async function getBalance(
  tx,
  warehouseId = fixture.warehouseId
) {
  return tx.stockBalance.findUniqueOrThrow({
    where: balanceKey(warehouseId),
  });
}

/**
 * Registra uma movimentação utilizando
 * o serviço central Stock Ledger.
 */
async function move(
  tx,
  type,
  quantity,
  warehouseId = fixture.warehouseId
) {
  return registerMovement(tx, {
    tenantId: fixture.tenantId,
    productId: fixture.productId,
    warehouseId,

    type,
    quantity,

    referenceType: "INTEGRATION_TEST",

    notes: "Teste automatizado de estoque",
  });
}

/**
 * Preparação da suíte.
 */
before(async () => {
  console.log(
    "\nPreparando testes de integração do estoque..."
  );

  await assertTestDatabase();

  fixture = await createInventoryFixture();

  console.log(
    "Tenant de teste:",
    fixture.tenantId
  );

  console.log(
    "Produto de teste:",
    fixture.productId
  );

  console.log(
    "Depósito origem:",
    fixture.warehouseId
  );

  console.log(
    "Depósito destino:",
    fixture.destinationWarehouseId
  );
});

/**
 * Limpeza após os testes.
 */
after(async () => {
  try {
    if (fixture) {
      await cleanupInventoryFixture(fixture);

      console.log(
        "Fixtures removidas com sucesso."
      );
    }
  } finally {
    await prisma.$disconnect();
  }
});

/**
 * TESTE 1
 * Entrada de estoque.
 */
test("Entrada aumenta o saldo", async () => {
  await withRollback(async (tx) => {
    await prepareBalance(
      tx,
      fixture.warehouseId,
      100
    );

    await move(tx, "IN", 20);

    const balance = await getBalance(tx);

    assert.equal(
      Number(balance.quantity),
      120
    );

    assert.equal(
      Number(balance.availableQuantity),
      120
    );
  });
});

/**
 * TESTE 2
 * Saída de estoque.
 */
test("Saída diminui o saldo", async () => {
  await withRollback(async (tx) => {
    await prepareBalance(
      tx,
      fixture.warehouseId,
      100
    );

    await move(tx, "OUT", 30);

    const balance = await getBalance(tx);

    assert.equal(
      Number(balance.quantity),
      70
    );

    assert.equal(
      Number(balance.availableQuantity),
      70
    );
  });
});

/**
 * TESTE 3
 * Ajuste positivo.
 */
test("Ajuste positivo aumenta o saldo", async () => {
  await withRollback(async (tx) => {
    await prepareBalance(
      tx,
      fixture.warehouseId,
      100
    );

    await move(
      tx,
      "ADJUSTMENT",
      15
    );

    const balance = await getBalance(tx);

    assert.equal(
      Number(balance.quantity),
      115
    );
  });
});

/**
 * TESTE 4
 * Ajuste negativo.
 */
test("Ajuste negativo diminui o saldo", async () => {
  await withRollback(async (tx) => {
    await prepareBalance(
      tx,
      fixture.warehouseId,
      100
    );

    await move(
      tx,
      "ADJUSTMENT",
      -10
    );

    const balance = await getBalance(tx);

    assert.equal(
      Number(balance.quantity),
      90
    );
  });
});

/**
 * TESTE 5
 * Bloqueio de saldo insuficiente.
 */
test("Bloqueia saída superior ao saldo", async () => {
  await withRollback(async (tx) => {
    await prepareBalance(
      tx,
      fixture.warehouseId,
      100
    );

    await assert.rejects(
      async () => {
        await move(
          tx,
          "OUT",
          150
        );
      },
      /Saldo insuficiente|Saldo disponível insuficiente/
    );

    const balance = await getBalance(tx);

    assert.equal(
      Number(balance.quantity),
      100
    );
  });
});

/**
 * TESTE 6
 * Preservação de reservas.
 */
test("Preserva estoque reservado", async () => {
  await withRollback(async (tx) => {
    await prepareBalance(
      tx,
      fixture.warehouseId,
      100,
      20
    );

    await move(tx, "OUT", 30);

    const balance = await getBalance(tx);

    assert.equal(
      Number(balance.quantity),
      70
    );

    assert.equal(
      Number(balance.reservedQuantity),
      20
    );

    assert.equal(
      Number(balance.availableQuantity),
      50
    );
  });
});

/**
 * TESTE 7
 * Não permite consumir estoque reservado.
 */
test("Bloqueia saída superior ao disponível", async () => {
  await withRollback(async (tx) => {
    await prepareBalance(
      tx,
      fixture.warehouseId,
      100,
      40
    );

    await assert.rejects(
      async () => {
        await move(
          tx,
          "OUT",
          70
        );
      },
      /Saldo insuficiente|Saldo disponível insuficiente/
    );
  });
});

/**
 * TESTE 8
 * Transferência entre depósitos.
 */
test("Transferência preserva saldo total", async () => {
  await withRollback(async (tx) => {
    await prepareBalance(
      tx,
      fixture.warehouseId,
      100
    );

    await prepareBalance(
      tx,
      fixture.destinationWarehouseId,
      20
    );

    await move(
      tx,
      "OUT",
      30,
      fixture.warehouseId
    );

    await move(
      tx,
      "IN",
      30,
      fixture.destinationWarehouseId
    );

    const origin = await getBalance(
      tx,
      fixture.warehouseId
    );

    const destination = await getBalance(
      tx,
      fixture.destinationWarehouseId
    );

    assert.equal(
      Number(origin.quantity),
      70
    );

    assert.equal(
      Number(destination.quantity),
      50
    );

    assert.equal(
      Number(origin.quantity) +
        Number(destination.quantity),
      120
    );
  });
});

/**
 * TESTE 9
 * Registro de movimentação.
 */
test("Movimentação registra histórico", async () => {
  await withRollback(async (tx) => {
    await prepareBalance(
      tx,
      fixture.warehouseId,
      100
    );

    const movement = await move(
      tx,
      "IN",
      25
    );

    assert.ok(movement.id);

    assert.equal(
      movement.type,
      "IN"
    );

    assert.equal(
      Number(movement.quantity),
      25
    );

    assert.equal(
      movement.productId,
      fixture.productId
    );

    assert.equal(
      movement.warehouseId,
      fixture.warehouseId
    );
  });
});

/**
 * TESTE 10
 * Atualização direta de saldo.
 */
test("Engine atualiza saldo corretamente", async () => {
  await withRollback(async (tx) => {
    await prepareBalance(
      tx,
      fixture.warehouseId,
      100
    );

    await applyBalanceChange(tx, {
      tenantId: fixture.tenantId,
      productId: fixture.productId,
      warehouseId: fixture.warehouseId,
      quantity: -25,
    });

    const balance = await getBalance(tx);

    assert.equal(
      Number(balance.quantity),
      75
    );

    assert.equal(
      Number(balance.availableQuantity),
      75
    );
  });
});

/**
 * TESTE 11
 * Confirma que o rollback funciona.
 */
test("Rollback não persiste movimentações", async () => {
  let movementId;

  await withRollback(async (tx) => {
    await prepareBalance(
      tx,
      fixture.warehouseId,
      100
    );

    const movement = await move(
      tx,
      "IN",
      10
    );

    movementId = movement.id;
  });

  const persisted =
    await prisma.stockMovement.findUnique({
      where: {
        id: movementId,
      },
    });

  assert.equal(persisted, null);
});