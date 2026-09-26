const prisma = require("../../../../infrastructure/prisma/client");

async function list(tenantId) {
  return prisma.stockMovement.findMany({
    where: {
      tenantId,
    },
    include: {
      product: true,
      warehouse: true,
    },
    orderBy: {
      createdAt: "desc",
    },
  });
}

async function create(tenantId, data) {
  return prisma.stockMovement.create({
    data: {
      tenantId,

      productId: data.productId,

      warehouseId: data.warehouseId,

      type: data.type,

      quantity: data.quantity,

      notes: data.notes,
    },

    include: {
      product: true,
      warehouse: true,
    },
  });
}

module.exports = {
  list,
  create,
};
