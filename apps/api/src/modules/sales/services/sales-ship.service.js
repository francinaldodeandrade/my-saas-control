const prisma = require(
  "../../../infrastructure/prisma/client"
);

async function shipSale(
  payload
) {

  const order =
    await prisma.salesOrder.findUnique({

      where: {
        id: payload.salesOrderId,
      },

      include: {
        items: true,
      },

    });

  if (!order) {
    return;
  }

  for (const item of order.items) {

    const warehouse =
      await prisma.warehouse.findFirst({

        where: {
          tenantId:
            payload.tenantId,
        },

      });

    if (!warehouse) {

      throw new Error(
        "Nenhum depósito encontrado"
      );

    }

    await prisma.stockMovement.create({

      data: {

        tenantId:
          payload.tenantId,

        productId:
          item.productId,

        warehouseId:
          warehouse.id,

        referenceType:
          "SALES_ORDER",

        referenceId:
          order.id,

        type:
          "OUT",

        quantity:
          Number(
            item.quantity
          ),

        notes:
          `Expedição ${order.code}`,

      },

    });

  }

  await prisma.salesOrder.update({

    where: {
      id: order.id,
    },

    data: {
      status: "SHIPPED",
    },

  });

  console.log(
    `✅ Venda expedida ${order.code}`
  );

}

module.exports = {
  shipSale,
};
