const prisma = require("../../../../infrastructure/prisma/client");

async function list(tenantId) {
  return prisma.address.findMany({
    where: {
      tenantId,
    },
    include: {
      customer: true,
      supplier: true,
    },
    orderBy: {
      city: "asc",
    },
  });
}

async function create(tenantId, data) {
  return prisma.address.create({
    data: {
      tenantId,

      customerId: data.customerId || null,
      supplierId: data.supplierId || null,

      street: data.street,
      number: data.number,
      district: data.district,
      city: data.city,
      state: data.state,
      zipCode: data.zipCode,
    },

    include: {
      customer: true,
      supplier: true,
    },
  });
}

async function findById(id, tenantId) {
  return prisma.address.findFirst({
    where: {
      id,
      tenantId,
    },
  });
}

async function update(id, tenantId, data) {
  return prisma.address.updateMany({
    where: {
      id,
      tenantId,
    },
    data,
  });
}

async function remove(id, tenantId) {
  return prisma.address.deleteMany({
    where: {
      id,
      tenantId,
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
