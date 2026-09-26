const prisma = require("../../../../infrastructure/prisma/client");

async function list(tenantId) {
  return prisma.unitOfMeasure.findMany({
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
  return prisma.unitOfMeasure.create({
    data: {
      tenantId,
      code: data.code,
      name: data.name,
    },
  });
}

async function findById(id, tenantId) {
  return prisma.unitOfMeasure.findFirst({
    where: {
      id,
      tenantId,
    },
  });
}

async function update(id, tenantId, data) {
  return prisma.unitOfMeasure.updateMany({
    where: {
      id,
      tenantId,
    },
    data,
  });
}

async function remove(id, tenantId) {
  return prisma.unitOfMeasure.updateMany({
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