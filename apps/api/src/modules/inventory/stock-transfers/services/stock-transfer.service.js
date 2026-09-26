const prisma = require(
  "../../../../infrastructure/prisma/client"
);

async function create(
  tenantId,
  data
) {

  const referenceId =
    crypto.randomUUID();

  await prisma.stockMovement.create({

    data: {

      tenantId,

      productId:
        data.productId,

      warehouseId:
        data.originWarehouseId,

      type: "OUT",

      quantity:
        Number(
          data.quantity
        ),

      referenceType:
        "TRANSFER",

      referenceId,

      notes:
        "Transferência origem",

    },

  });

  await prisma.stockMovement.create({

    data: {

      tenantId,

      productId:
        data.productId,

      warehouseId:
        data.destinationWarehouseId,

      type: "IN",

      quantity:
        Number(
          data.quantity
        ),

      referenceType:
        "TRANSFER",

      referenceId,

      notes:
        "Transferência destino",

    },

  });

  return {
    success: true,
  };

}

module.exports = {
  create,
};