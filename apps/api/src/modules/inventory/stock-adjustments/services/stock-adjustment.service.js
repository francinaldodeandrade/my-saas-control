const crypto = require("node:crypto");

const { Prisma } = require("@prisma/client");

const prisma = require(
  "../../../../infrastructure/prisma/client"
);

const {
  registerMovement,
} = require(
  "../../stock-movements/services/stock-ledger.service"
);

/**
 * Registra ajuste de estoque.
 *
 * Quantidade positiva: aumenta o saldo.
 * Quantidade negativa: diminui o saldo.
 *
 * StockMovement e StockBalance são
 * atualizados na mesma transação.
 */
async function create(tenantId, data) {
  const {
    productId,
    warehouseId,
    notes,
  } = data || {};

  const quantity = Number(data?.quantity);

  // Validações
  if (!tenantId) {
    throw new Error(
      "Tenant não informado"
    );
  }

  if (!productId) {
    throw new Error(
      "Produto é obrigatório"
    );
  }

  if (!warehouseId) {
    throw new Error(
      "Depósito é obrigatório"
    );
  }

  if (
    data?.quantity === "" ||
    data?.quantity == null ||
    !Number.isFinite(quantity) ||
    quantity === 0
  ) {
    throw new Error(
      "Quantidade de ajuste inválida"
    );
  }

  if (
    typeof notes !== "string" ||
    !notes.trim()
  ) {
    throw new Error(
      "Informe o motivo do ajuste"
    );
  }

  const referenceId = crypto.randomUUID();

  return prisma.$transaction(
    async (tx) => {
      // Validar produto
      const product =
        await tx.product.findFirst({
          where: {
            id: productId,
            tenantId,
            active: true,
            stockControlled: true,
          },
        });

      if (!product) {
        throw new Error(
          "Produto não encontrado, inativo ou sem controle de estoque"
        );
      }

      // Validar depósito
      const warehouse =
        await tx.warehouse.findFirst({
          where: {
            id: warehouseId,
            tenantId,
            active: true,
          },
        });

      if (!warehouse) {
        throw new Error(
          "Depósito não encontrado ou inativo"
        );
      }

      // Registrar ajuste pelo ledger
      const movement =
        await registerMovement(tx, {
          tenantId,
          productId,
          warehouseId,

          type: "ADJUSTMENT",

          quantity,

          notes: notes.trim(),

          referenceType: "ADJUSTMENT",

          referenceId,
        });

      // Retornar movimentação completa
      return tx.stockMovement.findUnique({
        where: {
          id: movement.id,
        },

        include: {
          product: true,
          warehouse: true,
        },
      });
    },
    {
      isolationLevel:
        Prisma.TransactionIsolationLevel.Serializable,

      maxWait: 10000,

      timeout: 20000,
    }
  );
}

module.exports = {
  create,
};