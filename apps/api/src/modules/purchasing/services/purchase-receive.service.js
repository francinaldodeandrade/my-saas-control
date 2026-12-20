const { Prisma } = require("@prisma/client");

const prisma = require(
  "../../../infrastructure/prisma/client"
);

const {
  registerMovement,
} = require(
  "../../inventory/stock-movements/services/stock-ledger.service"
);

async function receivePurchase(payload) {
  const {
    tenantId,
    purchaseOrderId,
  } = payload || {};

  if (!tenantId || !purchaseOrderId) {
    throw new Error(
      "Tenant e pedido de compra são obrigatórios"
    );
  }

  const maxAttempts = 3;

  for (
    let attempt = 1;
    attempt <= maxAttempts;
    attempt++
  ) {
    try {
      return await prisma.$transaction(
        async (tx) => {
          const order =
            await tx.purchaseOrder.findFirst({
              where: {
                id: purchaseOrderId,
                tenantId,
              },

              include: {
                items: true,
              },
            });

          if (!order) {
            throw new Error(
              "Pedido de compra não encontrado"
            );
          }

          // Proteção adicional contra reprocessamento
          if (order.status === "RECEIVED") {
            return {
              success: true,
              alreadyReceived: true,
              purchaseOrderId: order.id,
            };
          }

          if (order.status !== "APPROVED") {
            throw new Error(
              "Somente pedidos aprovados podem ser recebidos"
            );
          }

          if (!order.items.length) {
            throw new Error(
              "Pedido não possui itens"
            );
          }

          // Compatibilidade com o recebimento atual:
          // seleciona um depósito ativo do tenant.
          const warehouse =
            await tx.warehouse.findFirst({
              where: {
                tenantId,
                active: true,
              },

              orderBy: {
                code: "asc",
              },
            });

          if (!warehouse) {
            throw new Error(
              "Nenhum depósito ativo encontrado"
            );
          }

          const movements = [];

          for (const item of order.items) {
            const quantity = Number(
              item.quantity
            );

            if (
              !Number.isFinite(quantity) ||
              quantity <= 0
            ) {
              throw new Error(
                "Quantidade inválida no pedido"
              );
            }

            const product =
              await tx.product.findFirst({
                where: {
                  id: item.productId,
                  tenantId,
                },
              });

            if (!product) {
              throw new Error(
                `Produto não encontrado: ${item.productId}`
              );
            }

            const movement =
              await registerMovement(tx, {
                tenantId,

                productId: item.productId,

                warehouseId: warehouse.id,

                type: "IN",

                quantity,

                referenceType: "PURCHASE_ORDER",

                referenceId: order.id,

                notes: `Recebimento ${order.code}`,
              });

            movements.push(movement);
          }

          // Atualizar status dentro da mesma transação
          const result =
            await tx.purchaseOrder.updateMany({
              where: {
                id: order.id,
                tenantId,
                status: "APPROVED",
              },

              data: {
                status: "RECEIVED",
              },
            });

          if (result.count !== 1) {
            throw new Error(
              "Pedido alterado durante o recebimento"
            );
          }

          return {
            success: true,
            alreadyReceived: false,

            purchaseOrderId: order.id,
            code: order.code,
            status: "RECEIVED",

            warehouseId: warehouse.id,

            movementsCreated: movements.length,
          };
        },
        {
          isolationLevel:
            Prisma.TransactionIsolationLevel.Serializable,

          maxWait: 10000,
          timeout: 30000,
        }
      );
    } catch (error) {
      if (
        error.code === "P2034" &&
        attempt < maxAttempts
      ) {
        await new Promise((resolve) =>
          setTimeout(resolve, 100 * attempt)
        );

        continue;
      }

      throw error;
    }
  }
}

module.exports = {
  receivePurchase,
};