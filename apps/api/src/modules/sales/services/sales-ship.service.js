const { Prisma } = require("@prisma/client");

const prisma = require(
  "../../../infrastructure/prisma/client"
);

const {
  registerMovement,
} = require(
  "../../inventory/stock-movements/services/stock-ledger.service"
);

/**
 * Expedição completa de pedido de venda.
 *
 * Executado pelo worker BullMQ.
 *
 * Atualiza:
 * - StockBalance
 * - StockMovement
 * - SalesOrder
 *
 * Dentro da mesma transação Prisma.
 */
async function shipSale(payload) {
  const {
    tenantId,
    salesOrderId,
  } = payload || {};

  if (!tenantId || !salesOrderId) {
    throw new Error(
      "Tenant e pedido de venda são obrigatórios"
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
          // 1. Buscar pedido
          const order =
            await tx.salesOrder.findFirst({
              where: {
                id: salesOrderId,
                tenantId,
              },

              include: {
                items: true,
              },
            });

          if (!order) {
            throw new Error(
              "Pedido de venda não encontrado"
            );
          }

          // 2. Evitar expedição duplicada
          if (order.status === "SHIPPED") {
            return {
              success: true,
              alreadyShipped: true,
              salesOrderId: order.id,
            };
          }

          // 3. Validar status
          if (order.status !== "APPROVED") {
            throw new Error(
              "Somente pedidos aprovados podem ser expedidos"
            );
          }

          if (!order.items.length) {
            throw new Error(
              "Pedido de venda não possui itens"
            );
          }

          // 4. Selecionar depósito
          // Mantém compatibilidade com o fluxo atual.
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

          // 5. Registrar saídas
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

                type: "OUT",

                quantity,

                referenceType: "SALES_ORDER",

                referenceId: order.id,

                notes: `Expedição ${order.code}`,
              });

            movements.push(movement);
          }

          // 6. Atualizar status
          const result =
            await tx.salesOrder.updateMany({
              where: {
                id: order.id,
                tenantId,
                status: "APPROVED",
              },

              data: {
                status: "SHIPPED",
              },
            });

          if (result.count !== 1) {
            throw new Error(
              "Pedido alterado durante a expedição"
            );
          }

          return {
            success: true,
            alreadyShipped: false,

            salesOrderId: order.id,
            code: order.code,
            status: "SHIPPED",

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
      // Repetir apenas conflitos transacionais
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
  shipSale,
};