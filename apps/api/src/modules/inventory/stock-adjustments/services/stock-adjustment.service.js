const prisma = require(
  "../../../../infrastructure/prisma/client"
);

async function create(
  tenantId,
  data
) {

  return prisma.stockMovement.create({

    data: {

      tenantId,

      productId:
        data.productId,

      warehouseId:
        data.warehouseId,

      type:
        "ADJUSTMENT",

      quantity:
        Number(
          data.quantity
        ),

      notes:
        data.notes,

      referenceType:
        "ADJUSTMENT",

      referenceId:
        crypto.randomUUID(),

    },

    include: {
      product: true,
      warehouse: true,
    },

  });

}

module.exports = {
  create,
};
