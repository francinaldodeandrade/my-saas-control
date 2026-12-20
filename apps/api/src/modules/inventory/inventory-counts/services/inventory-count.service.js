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
 * Realiza uma contagem física imediata.
 *
 * Mantém a assinatura do serviço existente:
 * create(tenantId, data)
 *
 * Payload:
 * {
 *   productId,
 *   warehouseId,
 *   physicalQuantity,
 *   notes?
 * }
 */
async function create(tenantId, data) {
  const {
    productId,
    warehouseId,
    notes,
  } = data || {};

  const rawQuantity = data?.physicalQuantity;
  const physicalQuantity = Number(rawQuantity);

  if (!tenantId) {
    throw new Error("Tenant não informado");
  }

  if (!productId || !warehouseId) {
    throw new Error(
      "Produto e depósito são obrigatórios"
    );
  }

  if (
    rawQuantity === "" ||
    rawQuantity == null ||
    !Number.isFinite(physicalQuantity) ||
    physicalQuantity < 0
  ) {
    throw new Error(
      "Quantidade física inválida"
    );
  }

  const referenceId = crypto.randomUUID();

  const maxAttempts = 3;

  for (
    let attempt = 1;
    attempt <= maxAttempts;
    attempt++
  ) {
    try {
      return await prisma.$transaction(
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
              "Produto inexistente, inativo ou sem controle de estoque"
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
              "Depósito inexistente ou inativo"
            );
          }

          // Consultar saldo consolidado
          const balance =
            await tx.stockBalance.findUnique({
              where: {
                tenantId_productId_warehouseId: {
                  tenantId,
                  productId,
                  warehouseId,
                },
              },
            });

          const systemQuantity = Number(
            balance?.quantity ?? 0
          );

          const reservedQuantity = Number(
            balance?.reservedQuantity ?? 0
          );

          // Diferença entre contagem e sistema
          const difference =
            physicalQuantity - systemQuantity;

          // Não é necessário movimentar
          if (difference === 0) {
            return {
              success: true,
              adjusted: false,
              productId,
              warehouseId,
              systemQuantity,
              physicalQuantity,
              difference: 0,
            };
          }

          // Não permitir saldo físico menor que reserva
          if (physicalQuantity < reservedQuantity) {
            throw new Error(
              "Quantidade física inferior ao estoque reservado"
            );
          }

          // Registrar ajuste pelo ledger
          const movement =
            await registerMovement(tx, {
              tenantId,
              productId,
              warehouseId,
              type: "ADJUSTMENT",
              quantity: difference,
              notes: notes?.trim()
                ? `Inventário físico: ${notes.trim()}`
                : "Ajuste por inventário físico",
              referenceType: "INVENTORY",
              referenceId,
            });

          return {
            success: true,
            adjusted: true,
            productId,
            warehouseId,
            systemQuantity,
            physicalQuantity,
            difference,
            movementId: movement.id,
            referenceId,
          };
        },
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
  create,
};