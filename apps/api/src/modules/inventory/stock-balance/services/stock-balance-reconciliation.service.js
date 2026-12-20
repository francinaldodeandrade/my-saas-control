const { Prisma } = require("@prisma/client");

const prisma = require(
  "../../../../infrastructure/prisma/client"
);

/**
 * Calcula o efeito de uma movimentação.
 *
 * IN: soma
 * OUT: subtrai
 * ADJUSTMENT: utiliza quantidade com sinal
 *
 * Transferências registradas como IN/OUT
 * já são consideradas automaticamente.
 */
function calculateMovementQuantity(movement) {
  const quantity = Number(movement.quantity);

  if (!Number.isFinite(quantity)) {
    throw new Error(
      `Quantidade inválida na movimentação ${movement.id}`
    );
  }

  switch (movement.type) {
    case "IN":
    case "TRANSFER_IN":
    case "SHIPMENT_REVERSAL":
      return quantity;

    case "OUT":
    case "TRANSFER_OUT":
    case "RECEIPT_REVERSAL":
      return -quantity;

    case "ADJUSTMENT":
      return quantity;

    default:
      throw new Error(
        `Tipo de movimentação não suportado: ${movement.type}`
      );
  }
}

/**
 * Calcula saldos históricos sem modificar o banco.
 *
 * Retorna um registro por produto e depósito
 * que possua movimentações.
 */
async function calculateBalances(tenantId, db = prisma) {
  if (!tenantId) {
    throw new Error("tenantId é obrigatório");
  }

  const movements = await db.stockMovement.findMany({
    where: {
      tenantId,
    },

    select: {
      id: true,
      productId: true,
      warehouseId: true,
      type: true,
      quantity: true,
    },

    orderBy: {
      createdAt: "asc",
    },
  });

  const balances = new Map();

  for (const movement of movements) {
    const key = JSON.stringify([
      movement.productId,
      movement.warehouseId,
    ]);

    if (!balances.has(key)) {
      balances.set(key, {
        tenantId,
        productId: movement.productId,
        warehouseId: movement.warehouseId,
        quantity: 0,
      });
    }

    const balance = balances.get(key);

    balance.quantity +=
      calculateMovementQuantity(movement);
  }

  return Array.from(balances.values());
}

/**
 * Simula a reconciliação.
 *
 * Não modifica nenhum registro.
 */
async function previewReconciliation(tenantId) {
  const calculated = await calculateBalances(tenantId);

  const existing = await prisma.stockBalance.findMany({
    where: {
      tenantId,
    },

    select: {
      productId: true,
      warehouseId: true,
      quantity: true,
      reservedQuantity: true,
      availableQuantity: true,
    },
  });

  const existingMap = new Map(
    existing.map((balance) => [
      JSON.stringify([
        balance.productId,
        balance.warehouseId,
      ]),
      balance,
    ])
  );

  const calculatedMap = new Map(
    calculated.map((balance) => [
      JSON.stringify([
        balance.productId,
        balance.warehouseId,
      ]),
      balance,
    ])
  );

  const keys = new Set([
    ...existingMap.keys(),
    ...calculatedMap.keys(),
  ]);

  const differences = [];

  for (const key of keys) {
    const current = existingMap.get(key);
    const expected = calculatedMap.get(key);

    const [productId, warehouseId] =
      JSON.parse(key);

    const currentQuantity = Number(
      current?.quantity ?? 0
    );

    const expectedQuantity = Number(
      expected?.quantity ?? 0
    );

    const reservedQuantity = Number(
      current?.reservedQuantity ?? 0
    );

    const expectedAvailable =
      expectedQuantity - reservedQuantity;

    const currentAvailable = Number(
      current?.availableQuantity ?? 0
    );

    if (
      currentQuantity !== expectedQuantity ||
      currentAvailable !== expectedAvailable
    ) {
      differences.push({
        tenantId,
        productId,
        warehouseId,
        currentQuantity,
        expectedQuantity,
        reservedQuantity,
        currentAvailable,
        expectedAvailable,
        difference:
          expectedQuantity - currentQuantity,
      });
    }
  }

  return {
    tenantId,
    totalMovementsGroups: calculated.length,
    differencesCount: differences.length,
    differences,
  };
}

/**
 * Aplica a reconciliação.
 *
 * IMPORTANTE:
 * Executar somente com gravações de estoque
 * pausadas para o tenant.
 *
 * O preview deve ser conferido antes.
 */
async function reconcileBalances(
  tenantId,
  { dryRun = true } = {}
) {
  if (dryRun) {
    return previewReconciliation(tenantId);
  }

  if (!tenantId) {
    throw new Error("tenantId é obrigatório");
  }

  return prisma.$transaction(
    async (tx) => {
      const calculated = await calculateBalances(
        tenantId,
        tx
      );

      const existing =
        await tx.stockBalance.findMany({
          where: {
            tenantId,
          },
        });

      const calculatedMap = new Map(
        calculated.map((balance) => [
          JSON.stringify([
            balance.productId,
            balance.warehouseId,
          ]),
          balance,
        ])
      );

      const existingMap = new Map(
        existing.map((balance) => [
          JSON.stringify([
            balance.productId,
            balance.warehouseId,
          ]),
          balance,
        ])
      );

      const keys = new Set([
        ...calculatedMap.keys(),
        ...existingMap.keys(),
      ]);

      let updated = 0;
      let created = 0;

      for (const key of keys) {
        const expected = calculatedMap.get(key);
        const current = existingMap.get(key);

        const [productId, warehouseId] =
          JSON.parse(key);

        const quantity = Number(
          expected?.quantity ?? 0
        );

        const reservedQuantity = Number(
          current?.reservedQuantity ?? 0
        );

        const availableQuantity =
          quantity - reservedQuantity;

        if (availableQuantity < 0) {
          throw new Error(
            `Saldo disponível negativo para produto ${productId} no depósito ${warehouseId}`
          );
        }

        if (current) {
          await tx.stockBalance.update({
            where: {
              tenantId_productId_warehouseId: {
                tenantId,
                productId,
                warehouseId,
              },
            },

            data: {
              quantity,
              availableQuantity,
            },
          });

          updated++;
        } else {
          await tx.stockBalance.create({
            data: {
              tenantId,
              productId,
              warehouseId,
              quantity,
              reservedQuantity: 0,
              availableQuantity: quantity,
            },
          });

          created++;
        }
      }

      return {
        success: true,
        tenantId,
        created,
        updated,
        total: keys.size,
      };
    },
    {
      isolationLevel:
        Prisma.TransactionIsolationLevel.Serializable,

      maxWait: 10000,
      timeout: 60000,
    }
  );
}

module.exports = {
  calculateMovementQuantity,
  calculateBalances,
  previewReconciliation,
  reconcileBalances,
};