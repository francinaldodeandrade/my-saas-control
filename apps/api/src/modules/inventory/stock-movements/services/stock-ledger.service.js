const {
  applyBalanceChange,
} = require(
  "../../stock-balance/services/stock-balance.engine"
);

const MOVEMENT_EFFECTS = {
  IN: 1,
  OUT: -1,
  ADJUSTMENT: 1,
  TRANSFER_IN: 1,
  TRANSFER_OUT: -1,
  RECEIPT_REVERSAL: -1,
  SHIPMENT_REVERSAL: 1,
};

/**
 * Registra uma movimentação dentro
 * de uma transação Prisma existente.
 */
async function registerMovement(
  tx,
  {
    tenantId,
    productId,
    warehouseId,
    type,
    quantity,
    notes,
    referenceType,
    referenceId,
  }
) {
  const effect = MOVEMENT_EFFECTS[type];

  if (effect === undefined) {
    throw new Error(
      `Tipo de movimentação inválido: ${type}`
    );
  }

  const amount = Number(quantity);

  if (
    !Number.isFinite(amount) ||
    amount === 0
  ) {
    throw new Error(
      "Quantidade inválida"
    );
  }

  // Ajustes podem ser positivos ou negativos.
  // Demais movimentos exigem quantidade positiva.
  if (
    type !== "ADJUSTMENT" &&
    amount < 0
  ) {
    throw new Error(
      "Quantidade deve ser positiva"
    );
  }

  const delta = amount * effect;

  await applyBalanceChange(tx, {
    tenantId,
    productId,
    warehouseId,
    quantity: delta,
  });

  return tx.stockMovement.create({
    data: {
      tenantId,
      productId,
      warehouseId,
      type,
      quantity: amount,
      notes,
      referenceType,
      referenceId,
    },
  });
}

module.exports = {
  registerMovement,
};