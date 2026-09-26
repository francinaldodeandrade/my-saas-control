const prisma = require("../../../../infrastructure/prisma/client");

async function list(tenantId) {
  return prisma.category.findMany({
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
  return prisma.category.create({
    data: {
      tenantId,
      name: data.name,
      description: data.description,
    },
  });
}

async function findById(id, tenantId) {
  return prisma.category.findFirst({
    where: {
      id,
      tenantId,
    },
  });
}

async function update(id, tenantId, data) {
  return prisma.category.updateMany({
    where: {
      id,
      tenantId,
    },
    data,
  });
}

async function remove(id, tenantId) {
  return prisma.category.updateMany({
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
