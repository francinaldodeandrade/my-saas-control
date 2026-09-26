const prisma = require("../../../../infrastructure/prisma/client");

async function list() {
  return prisma.contact.findMany({
    include: {
      customer: true,
      supplier: true,
    },
    orderBy: {
      name: "asc",
    },
  });
}

async function create(tenantId, data) {
  return prisma.contact.create({
    data: {
      tenantId,
      customerId: data.customerId || null,
      supplierId: data.supplierId || null,
      name: data.name,
      email: data.email,
      phone: data.phone,
      position: data.position,
    },
    include: {
      customer: true,
      supplier: true,
    },
  });
}

async function findById(id) {
  return prisma.contact.findUnique({
    where: {
      id,
    },
    include: {
      customer: true,
      supplier: true,
    },
  });
}

async function update(id, data) {
  return prisma.contact.update({
    where: {
      id,
    },
    data,
  });
}

async function remove(id) {
  return prisma.contact.delete({
    where: {
      id,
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
