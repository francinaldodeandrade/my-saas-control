const prisma = require(
  "../../../../infrastructure/prisma/client"
);

const generateSequence = require(
  "../../../../shared/sequence/generateSequence"
);

const generateCode = require(
  "../../../../shared/code/generateCode"
);

const ENTITIES = require(
  "../../../../shared/sequence/entities"
);

const stockEngine = require(
  "../../../../shared/stock/stock.engine"
);

async function list(
  tenantId
) {

  return prisma.salesOrder.findMany({

    where: {
      tenantId,
    },

    include: {

      customer: true,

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
      ENTITIES.SALES_ORDER
    );

  const code =
    generateCode(
      ENTITIES.SALES_ORDER,
      sequence
    );

  let totalAmount = 0;

  for (
    const item of data.items
  ) {

    totalAmount +=
      Number(item.quantity)
      *
      Number(item.unitPrice);

  }

  return prisma.salesOrder.create({

    data: {

      tenantId,

      sequence,

      code,

      customerId:
        data.customerId,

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

      customer: true,

      items: {
        include: {
          product: true,
        },
      },

    },

  });

}

async function findById(
  id,
  tenantId
) {

  return prisma.salesOrder.findFirst({

    where: {
      id,
      tenantId,
    },

    include: {

      customer: true,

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

  return prisma.salesOrder.updateMany({

    where: {
      id,
      tenantId,
    },

    data: {

      customerId:
        data.customerId,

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

  return prisma.salesOrder.updateMany({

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

async function ship(
  id,
  tenantId
) {

  const order =
    await prisma.salesOrder.findFirst({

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
    "SHIPPED"
  ) {

    throw new Error(
      "Pedido já expedido"
    );

  }

  if (
    order.status !==
    "APPROVED"
  ) {

    throw new Error(
      "Somente pedidos aprovados podem ser expedidos"
    );

  }

  await stockEngine.shipSale({

    tenantId,

    salesOrderId:
      order.id,

    referenceType:
      "SALES_ORDER",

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

  ship,

};