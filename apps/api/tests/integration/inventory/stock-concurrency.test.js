const {
  test,
  before,
  after,
} = require("node:test");

const assert = require("node:assert/strict");

const { Prisma } = require("@prisma/client");

const prisma = require(
  "../../../src/infrastructure/prisma/client"
);

const {
  registerMovement,
} = require(
  "../../../src/modules/inventory/stock-movements/services/stock-ledger.service"
);

const {
  assertTestDatabase,
  createInventoryFixture,
  cleanupInventoryFixture,
} = require(
  "./fixtures/inventory.fixture"
);

let fixture;

const MAX_ATTEMPTS = 5;

const sleep = (ms) =>
  new Promise((resolve) => setTimeout(resolve, ms));

/**
 * Executa transação serializável
 * com tentativas para conflitos P2034.
 */
async function runTransaction(callback) {
  for (
    let attempt = 1;
    attempt <= MAX_ATTEMPTS;
    attempt++
  ) {
    try {
      return await prisma.$transaction(
        callback,
        {
          isolationLevel:
            Prisma.TransactionIsolationLevel.Serializable,

          maxWait: 10000,
          timeout: 20000,
        }
      );
    } catch (error) {
      if (
        error.code === "P2034" &&
        attempt < MAX_ATTEMPTS
      ) {
        await sleep(
          50 * attempt + Math.random() * 50
        );

        continue;
      }

      throw error;
    }
  }
}

/**
 * Chave única do saldo.
 */
function balanceKey() {
  return {
    tenantId_productId_warehouseId: {
      tenantId: fixture.tenantId,
      productId: fixture.productId,
      warehouseId: fixture.warehouseId,
    },
  };
}

/**
 * Define saldo inicial.
 *
 * Executado somente no banco de testes.
 */
async function prepareBalance(
  quantity,
  reservedQuantity = 0
) {
  await prisma.stockBalance.upsert({
    where: balanceKey(),

    create: {
      tenantId: fixture.tenantId,
      productId: fixture.productId,
      warehouseId: fixture.warehouseId,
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
 * Consulta saldo atual.
 */
async function getBalance() {
  return prisma.stockBalance.findUniqueOrThrow({
    where: balanceKey(),
  });
}

/**
 * Registra uma movimentação
 * usando transação independente.
 */
async function executeMovement(
  type,
  quantity,
  referenceId
) {
  return runTransaction(async (tx) => {
    return registerMovement(tx, {
      tenantId: fixture.tenantId,
      productId: fixture.productId,
      warehouseId: fixture.warehouseId,

      type,
      quantity,

      referenceType: "CONCURRENCY_TEST",
      referenceId,

      notes: "Teste de concorrência",
    });
  });
}

/**
 * Conta movimentações de um teste.
 */
async function countMovements(referenceIds) {
  return prisma.stockMovement.count({
    where: {
      tenantId: fixture.tenantId,
      referenceType: "CONCURRENCY_TEST",

      referenceId: {
        in: referenceIds,
      },
    },
  });
}

/**
 * Preparação.
 */
before(async () => {
  console.log(
    "\nPreparando testes de concorrência..."
  );

  await assertTestDatabase();

  fixture = await createInventoryFixture();

  console.log(
    "Tenant:",
    fixture.tenantId
  );

  console.log(
    "Produto:",
    fixture.productId
  );

  console.log(
    "Depósito:",
    fixture.warehouseId
  );
});

/**
 * Limpeza.
 */
after(async () => {
  try {
    if (fixture) {
      await cleanupInventoryFixture(fixture);

      console.log(
        "Fixtures removidas."
      );
    }
  } finally {
    await prisma.$disconnect();
  }
});

/**
 * TESTE 1
 *
 * Duas saídas simultâneas:
 *
 * Saldo inicial: 100
 *
 * Operação A: -70
 * Operação B: -60
 *
 * Apenas uma deve ser autorizada.
 */
test(
  "Impede duas saídas concorrentes acima do saldo",
  { concurrency: false },
  async () => {
    await prepareBalance(100);

    const references = [
      "CONCURRENT-OUT-A",
      "CONCURRENT-OUT-B",
    ];

    const results = await Promise.allSettled([
      executeMovement(
        "OUT",
        70,
        references[0]
      ),

      executeMovement(
        "OUT",
        60,
        references[1]
      ),
    ]);

    const successful = results.filter(
      (result) =>
        result.status === "fulfilled"
    );

    const failed = results.filter(
      (result) =>
        result.status === "rejected"
    );

    console.log(
      "Operações autorizadas:",
      successful.length
    );

    console.log(
      "Operações rejeitadas:",
      failed.length
    );

    // Apenas uma operação deve passar.
    assert.equal(successful.length, 1);

    assert.equal(failed.length, 1);

    // A operação rejeitada deve ser por saldo
    // insuficiente, não por erro inesperado.
    assert.match(
      String(failed[0].reason?.message),
      /Saldo insuficiente|Saldo disponível insuficiente/
    );

    const balance = await getBalance();

    const quantity = Number(
      balance.quantity
    );

    const available = Number(
      balance.availableQuantity
    );

    assert.ok(quantity >= 0);

    assert.equal(
      quantity,
      available
    );

    // O saldo deve refletir exatamente
    // a operação que foi autorizada.
    const successfulQuantity =
      Number(successful[0].value.quantity);

    assert.equal(
      quantity,
      100 - successfulQuantity
    );

    const movements =
      await countMovements(references);

    assert.equal(movements, 1);
  }
);

/**
 * TESTE 2
 *
 * Duas entradas simultâneas:
 *
 * Saldo inicial: 100
 *
 * Entrada A: +30
 * Entrada B: +40
 *
 * Resultado esperado: 170
 */
test(
  "Processa duas entradas simultâneas",
  { concurrency: false },
  async () => {
    await prepareBalance(100);

    const references = [
      "CONCURRENT-IN-A",
      "CONCURRENT-IN-B",
    ];

    const results = await Promise.allSettled([
      executeMovement(
        "IN",
        30,
        references[0]
      ),

      executeMovement(
        "IN",
        40,
        references[1]
      ),
    ]);

    for (const result of results) {
      if (result.status === "rejected") {
        console.error(
          "Falha na entrada:",
          result.reason
        );
      }
    }

    assert.equal(
      results.filter(
        (result) =>
          result.status === "fulfilled"
      ).length,
      2
    );

    const balance = await getBalance();

    assert.equal(
      Number(balance.quantity),
      170
    );

    assert.equal(
      Number(balance.availableQuantity),
      170
    );

    const movements =
      await countMovements(references);

    assert.equal(movements, 2);
  }
);

/**
 * TESTE 3
 *
 * Concorrência com estoque reservado.
 *
 * Saldo físico: 100
 * Reservado: 40
 * Disponível: 60
 *
 * Duas saídas de 40.
 *
 * Apenas uma deve passar.
 */
test(
  "Protege saldo reservado sob concorrência",
  { concurrency: false },
  async () => {
    await prepareBalance(100, 40);

    const references = [
      "CONCURRENT-RESERVED-A",
      "CONCURRENT-RESERVED-B",
    ];

    const results = await Promise.allSettled([
      executeMovement(
        "OUT",
        40,
        references[0]
      ),

      executeMovement(
        "OUT",
        40,
        references[1]
      ),
    ]);

    const successful = results.filter(
      (result) =>
        result.status === "fulfilled"
    );

    const failed = results.filter(
      (result) =>
        result.status === "rejected"
    );

    assert.equal(successful.length, 1);

    assert.equal(failed.length, 1);

    assert.match(
      String(failed[0].reason?.message),
      /Saldo insuficiente|Saldo disponível insuficiente/
    );

    const balance = await getBalance();

    assert.equal(
      Number(balance.quantity),
      60
    );

    assert.equal(
      Number(balance.reservedQuantity),
      40
    );

    assert.equal(
      Number(balance.availableQuantity),
      20
    );

    const movements =
      await countMovements(references);

    assert.equal(movements, 1);
  }
);