// const prisma = require(
//   "../../../infrastructure/prisma/client"
// );

// async function receivePurchase(
//   payload
// ) {

//   const order =
//     await prisma.purchaseOrder.findUnique({

//       where: {
//         id:
//           payload.purchaseOrderId,
//       },

//       include: {
//         items: true,
//       },

//     });

//   if (!order) {
//     return;
//   }

//   for (
//     const item of order.items
//   ) {

//     const warehouse =
//       await prisma.warehouse.findFirst({

//         where: {
//           tenantId:
//             payload.tenantId,
//         },

//       });

//     if (!warehouse) {

//       throw new Error(
//         "Nenhum depósito encontrado"
//       );

//     }

//     await prisma.stockMovement.create({

//       data: {

//         tenantId:
//           payload.tenantId,

//         productId:
//           item.productId,

//         warehouseId:
//           warehouse.id,

//         referenceType:
//           "PURCHASE_ORDER",

//         referenceId:
//           order.id,

//         type:
//           "IN",

//         quantity:
//           Number(
//             item.quantity
//           ),

//         notes:
//           `Recebimento ${order.code}`,

//       },

//     });

//   }

//   await prisma.purchaseOrder.update({

//     where: {
//       id: order.id,
//     },

//     data: {
//       status:
//         "RECEIVED",
//     },

//   });

// }

// module.exports = {
//   receivePurchase,
// };

const prisma = require(
  "../../../infrastructure/prisma/client"
);

async function receivePurchase(
  payload
) {

  console.log(
    "🔥 receivePurchase iniciado",
    payload
  );

  const order =
    await prisma.purchaseOrder.findUnique({
      where: {
        id: payload.purchaseOrderId,
      },

      include: {
        items: true,
      },
    });

  console.log(
    "📄 Pedido encontrado:",
    order?.code
  );

  if (!order) {

    console.log(
      "❌ Pedido não encontrado"
    );

    return;
  }

  for (const item of order.items) {

    console.log(
      "📦 Processando item:",
      item.productId
    );

    const warehouse =
      await prisma.warehouse.findFirst({
        where: {
          tenantId: payload.tenantId,
        },
      });

    console.log(
      "🏢 Depósito:",
      warehouse?.code
    );

    if (!warehouse) {
      throw new Error(
        "Nenhum depósito encontrado"
      );
    }

    const movement =
      await prisma.stockMovement.create({
        data: {

          tenantId:
            payload.tenantId,

          productId:
            item.productId,

          warehouseId:
            warehouse.id,

          referenceType:
            "PURCHASE_ORDER",

          referenceId:
            order.id,

          type:
            "IN",

          quantity:
            Number(
              item.quantity
            ),

          notes:
            `Recebimento ${order.code}`,
        },
      });

    console.log(
      "✅ Movimento criado:",
      movement.id
    );
  }

  await prisma.purchaseOrder.update({
    where: {
      id: order.id,
    },

    data: {
      status: "RECEIVED",
    },
  });

  console.log(
    "✅ Pedido atualizado para RECEIVED"
  );
}

module.exports = {
  receivePurchase,
};