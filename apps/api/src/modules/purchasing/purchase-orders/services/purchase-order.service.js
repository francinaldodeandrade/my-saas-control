const prisma = require(
  "../../../../infrastructure/prisma/client"
);

const generateSequence = require(
  "../../../../shared/sequence/generateSequence"
);

const ENTITIES = require(
  "../../../../shared/sequence/entities"
);

const generateCode = require(
  "../../../../shared/code/generateCode"
);

const getTenantContext = require(
  "../../../../shared/tenant/getTenantContext"
);

const {
  validatePurchaseProduct,
} = require(
  "../../../../domain/business-rules/purchasing.rules"
);

const stockEngine = require(
  "../../../../shared/stock/stock.engine"
);

const {
  alreadyProcessed,
} = require(
  "../../../../jobs/helpers/idempotency"
);

async function list(
  tenantId
) {

  return prisma.purchaseOrder
    .findMany({

      where: {
        tenantId,
      },

      include: {

        supplier: true,

        items: {
          include: {
            product: true,
          },
        },

      },

      orderBy: {
        sequence: "asc",
      },

    });

}

async function create(
  tenantId,
  data
) {

  const sequence =
    await generateSequence(
      tenantId,
      ENTITIES
        .PURCHASE_ORDER
    );

  const code =
    generateCode(
      ENTITIES
        .PURCHASE_ORDER,
      sequence
    );

  const context =
    await getTenantContext(
      tenantId
    );

  let totalAmount = 0;

  for (
    const item of data.items
  ) {

    const product =
      await prisma.product
        .findFirst({

          where: {
            id:
              item.productId,
            tenantId,
          },

        });

    if (!product) {

      throw new Error(
        "Produto não encontrado"
      );

    }

    validatePurchaseProduct(
      context.settings,
      product
    );

    totalAmount +=
      Number(
        item.quantity
      ) *
      Number(
        item.unitPrice
      );

  }

  const order =
    await prisma.purchaseOrder
      .create({

        data: {

          tenantId,

          sequence,

          code,

          supplierId:
            data.supplierId,

          notes:
            data.notes,

          totalAmount,

          items: {

            create:
              data.items.map(
                item => ({

                  productId:
                    item.productId,

                  quantity:
                    item.quantity,

                  unitPrice:
                    item.unitPrice,

                  totalPrice:
                    Number(
                      item.quantity
                    ) *
                    Number(
                      item.unitPrice
                    ),

                })
              ),

          },

        },

        include: {

          supplier: true,

          items: {
            include: {
              product: true,
            },
          },

        },

      });

  return order;

}

async function findById(
  id,
  tenantId
) {

  return prisma.purchaseOrder
    .findFirst({

      where: {
        id,
        tenantId,
      },

      include: {

        supplier: true,

        items: {
          include: {
            product: true,
          },
        },

      },

    });

}

async function update(
  id,
  tenantId,
  data
) {

  return prisma
    .purchaseOrder
    .updateMany({

      where: {
        id,
        tenantId,
      },

      data: {

        supplierId:
          data.supplierId,

        notes:
          data.notes,

        status:
          data.status,

      },

    });

}

async function remove(
  id,
  tenantId
) {

  return prisma
    .purchaseOrder
    .updateMany({

      where: {
        id,
        tenantId,
      },

      data: {

        status:
          "CANCELED",

      },

    });

}

// async function receive(
//   id,
//   tenantId
// ) {

//   const order =
//     await prisma.purchaseOrder.findFirst({

//       where: {
//         id,
//         tenantId,
//       },

//       include: {
//         items: true,
//       },

//     });

//   if (!order) {

//     throw new Error(
//       "Pedido não encontrado"
//     );

//   }

//   if (
//     order.status ===
//     "RECEIVED"
//   ) {

//     throw new Error(
//       "Pedido já recebido"
//     );

//   }

//   if (
//     order.status !==
//     "APPROVED"
//   ) {

//     throw new Error(
//       "Somente pedidos aprovados podem ser recebidos"
//     );

//   }

//   await stockEngine.receivePurchase({

//     tenantId,

//     purchaseOrderId:
//       order.id,

//     referenceType:
//       "PURCHASE_ORDER",

//     referenceId:
//       order.id,

//   });

// }

async function receive(
  id,
  tenantId
) {

  const order =
    await prisma.purchaseOrder.findFirst({

      where: {
        id,
        tenantId,
      },

      include: {
        items: true,
      },

    });

  if (!order) {

    throw new Error(
      "Pedido não encontrado"
    );

  }

  if (
    order.status ===
    "RECEIVED"
  ) {

    throw new Error(
      "Pedido já recebido"
    );

  }

  if (
    order.status !==
    "APPROVED"
  ) {

    throw new Error(
      "Somente pedidos aprovados podem ser recebidos"
    );

  }

  const processed =
    await alreadyProcessed(
      "stock",
      "PURCHASE_ORDER",
      order.id
    );

  if (processed) {

    throw new Error(
      "Recebimento já processado"
    );

  }

  await stockEngine.receivePurchase({

    tenantId,

    purchaseOrderId:
      order.id,

    referenceType:
      "PURCHASE_ORDER",

    referenceId:
      order.id,

  });

}

module.exports = {

  list,

  create,

  findById,

  update,

  remove,

  receive,

};
