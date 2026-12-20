/**
 * Atualiza o saldo de um produto em um depósito.
 *
 * Deve ser executado dentro de uma transação Prisma.
 *
 * quantity:
 *   positivo = entrada
 *   negativo = saída
 */
async function applyBalanceChange(
  tx,
  {
    tenantId,
    productId,
    warehouseId,
    quantity,
  }
) {
  const delta = Number(quantity);

  if (
    !tenantId ||
    !productId ||
    !warehouseId
  ) {
    throw new Error(
      "Tenant, produto e depósito são obrigatórios"
    );
  }

  if (
    !Number.isFinite(delta) ||
    delta === 0
  ) {
    throw new Error(
      "Quantidade de movimentação inválida"
    );
  }

  const key = {
    tenantId_productId_warehouseId: {
      tenantId,
      productId,
      warehouseId,
    },
  };

  // ENTRADA
  if (delta > 0) {
    return tx.stockBalance.upsert({
      where: key,

      create: {
        tenantId,
        productId,
        warehouseId,
        quantity: delta,
        reservedQuantity: 0,
        availableQuantity: delta,
      },

      update: {
        quantity: {
          increment: delta,
        },

        availableQuantity: {
          increment: delta,
        },
      },
    });
  }

  // SAÍDA
  const amount = Math.abs(delta);

  const result =
    await tx.stockBalance.updateMany({
      where: {
        tenantId,
        productId,
        warehouseId,

        quantity: {
          gte: amount,
        },

        availableQuantity: {
          gte: amount,
        },
      },

      data: {
        quantity: {
          decrement: amount,
        },

        availableQuantity: {
          decrement: amount,
        },
      },
    });

  if (result.count !== 1) {
    throw new Error(
      "Saldo insuficiente ou inexistente no depósito"
    );
  }

  return tx.stockBalance.findUnique({
    where: key,
  });
}

module.exports = {
  applyBalanceChange,
};