const prisma = require(
  "../../../../infrastructure/prisma/client"
);

const { Prisma } = require("@prisma/client");

const {
  registerMovement,
} = require(
  "./stock-ledger.service"
);

/**
 * Lista movimentações de estoque.
 *
 * Mantém compatibilidade com o frontend.
 */
async function list(tenantId) {
  return prisma.stockMovement.findMany({
    where: {
      tenantId,
    },

    include: {
      product: true,
      warehouse: true,
    },

    orderBy: {
      createdAt: "desc",
    },
  });
}

/**
 * Cria uma movimentação de estoque.
 *
 * Atualiza StockBalance e StockMovement
 * dentro da mesma transação.
 */
async function create(tenantId, data) {
  const {
    productId,
    warehouseId,
    type,
    notes,
  } = data;

  const quantity = Number(data.quantity);

  // Validações básicas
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
    !Number.isFinite(quantity) ||
    quantity === 0
  ) {
    throw new Error(
      "Quantidade inválida"
    );
  }

  if (
    !["IN", "OUT", "ADJUSTMENT"].includes(type)
  ) {
    throw new Error(
      "Tipo de movimentação inválido"
    );
  }

  if (
    type !== "ADJUSTMENT" &&
    quantity < 0
  ) {
    throw new Error(
      "Quantidade deve ser positiva"
    );
  }

  return prisma.$transaction(
    async (tx) => {
      // Valida produto
      const product =
        await tx.product.findFirst({
          where: {
            id: productId,
            tenantId,
            active: true,
          },
        });

      if (!product) {
        throw new Error(
          "Produto não encontrado ou inativo"
        );
      }

      // Valida depósito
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

      // Registra movimento e atualiza saldo
      const movement =
        await registerMovement(tx, {
          tenantId,
          productId,
          warehouseId,
          type,
          quantity,
          notes: notes || null,
          referenceType: "MANUAL",
        });

      // Retorna movimentação com relacionamentos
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
  list,
  create,
};