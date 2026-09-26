const prisma = require("../../../../infrastructure/prisma/client");

async function list(tenantId) {
  return prisma.warehouse.findMany({
    where: {
      tenantId,
      active: true,
    },
    orderBy: {
      name: "asc",
    },
  });
}

async function create(tenantId, data) {

  return prisma.warehouse.create({
    data: {
      tenantId,

      code: data.code,

      name: data.name,

      warehouseType:
        data.warehouseType ??
        "FINISHED_PRODUCT",
    },
  });

}

async function findById(id, tenantId) {
  return prisma.warehouse.findFirst({
    where: {
      id,
      tenantId,
    },
  });
}

async function update(
  id,
  tenantId,
  data
) {

  return prisma.warehouse.updateMany({
    where: {
      id,
      tenantId,
    },

    data: {
      code: data.code,

      name: data.name,

      warehouseType:
        data.warehouseType,

      active:
        data.active,
    },
  });

}

async function remove(id, tenantId) {
  return prisma.warehouse.updateMany({
    where: {
      id,
      tenantId,
    },
    data: {
      active: false,
    },
  });
}

module.exports = {
  list,
  create,
  findById,
  update,
  remove,
};
