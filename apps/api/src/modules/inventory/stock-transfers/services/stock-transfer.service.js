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

const MAX_ATTEMPTS = 3;

const sleep = (ms) =>
  new Promise((resolve) => setTimeout(resolve, ms));

/**
 * Transferência imediata entre depósitos.
 *
 * Registra:
 * - OUT no depósito de origem
 * - IN no depósito de destino
 *
 * Atualiza StockBalance e StockMovement
 * dentro da mesma transação Prisma.
 *
 * Mantém a assinatura:
 * create(tenantId, data)
 */
async function create(tenantId, data) {
  const {
    productId,
    originWarehouseId,
    destinationWarehouseId,
    notes,
  } = data || {};

  const rawQuantity = data?.quantity;
  const quantity = Number(rawQuantity);

  if (!tenantId) {
    throw new Error("Tenant não informado");
  }

  if (
    !productId ||
    !originWarehouseId ||
    !destinationWarehouseId
  ) {
    throw new Error(
      "Produto, origem e destino são obrigatórios"
    );
  }

  if (originWarehouseId === destinationWarehouseId) {
    throw new Error(
      "O depósito de origem deve ser diferente do destino"
    );
  }

  if (
    rawQuantity == null ||
    rawQuantity === "" ||
    !Number.isFinite(quantity) ||
    quantity <= 0
  ) {
    throw new Error(
      "A quantidade deve ser maior que zero"
    );
  }

  if (
    notes != null &&
    typeof notes !== "string"
  ) {
    throw new Error(
      "Observações inválidas"
    );
  }

  // Identificador compartilhado pelas duas movimentações.
  const referenceId = crypto.randomUUID();

  for (
    let attempt = 1;
    attempt <= MAX_ATTEMPTS;
    attempt++
  ) {
    try {
      return await prisma.$transaction(
        async (tx) => {
          // 1. Validar produto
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

          // 2. Validar os dois depósitos
          const warehouses =
            await tx.warehouse.findMany({
              where: {
                tenantId,
                active: true,
                id: {
                  in: [
                    originWarehouseId,
                    destinationWarehouseId,
                  ],
                },
              },
            });

          if (warehouses.length !== 2) {
            throw new Error(
              "Depósito de origem ou destino inválido"
            );
          }

          // 3. Registrar saída da origem
          const outgoing =
            await registerMovement(tx, {
              tenantId,
              productId,
              warehouseId: originWarehouseId,
              type: "OUT",
              quantity,
              referenceType: "TRANSFER",
              referenceId,
              notes: notes?.trim()
                ? `Transferência origem: ${notes.trim()}`
                : "Transferência origem",
            });

          // 4. Registrar entrada no destino
          const incoming =
            await registerMovement(tx, {
              tenantId,
              productId,
              warehouseId: destinationWarehouseId,
              type: "IN",
              quantity,
              referenceType: "TRANSFER",
              referenceId,
              notes: notes?.trim()
                ? `Transferência destino: ${notes.trim()}`
                : "Transferência destino",
            });

          // 5. Retornar resultado
          return {
            success: true,
            referenceId,
            productId,
            originWarehouseId,
            destinationWarehouseId,
            quantity,
            movements: {
              outgoingId: outgoing.id,
              incomingId: incoming.id,
            },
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
      // Repetir somente conflitos transacionais.
      if (
        error.code === "P2034" &&
        attempt < MAX_ATTEMPTS
      ) {
        await sleep(
          100 * attempt + Math.random() * 100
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