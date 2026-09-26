const prisma = require(
  "../../../../infrastructure/prisma/client"
);

async function create(
  tenantId,
  data
) {

  const movements =
    await prisma.stockMovement.findMany({

      where: {

        tenantId,

        productId:
          data.productId,

      },

    });

  let systemQuantity = 0;

  for (const movement of movements) {

    if (
      movement.type === "IN"
    ) {

      systemQuantity +=
        movement.quantity;

    }

    if (
      movement.type === "OUT"
    ) {

      systemQuantity -=
        movement.quantity;

    }

    if (
      movement.type ===
      "ADJUSTMENT"
    ) {

      systemQuantity +=
        movement.quantity;

    }

  }

  const difference =
    data.physicalQuantity -
    systemQuantity;

  if (
    difference !== 0
  ) {

    await prisma.stockMovement
      .create({

        data: {

          tenantId,

          productId:
            data.productId,

          warehouseId:
            data.warehouseId,

          type:
            "ADJUSTMENT",

          quantity:
            difference,

          referenceType:
            "INVENTORY",

          referenceId:
            crypto.randomUUID(),

          notes:
            "Inventário",

        },

      });

  }

  return {

    systemQuantity,

    physicalQuantity:
      data.physicalQuantity,

    difference,

  };

}

module.exports = {
  create,
};