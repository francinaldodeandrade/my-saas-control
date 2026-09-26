const prisma = require("../../../../infrastructure/prisma/client");

const generateSequence = require(
  "../../../../shared/sequence/generateSequence"
);

const ENTITIES = require(
  "../../../../shared/sequence/entities"
);

const generateCode = require(
  "../../../../shared/code/generateCode"
);


async function list(tenantId) {
  return prisma.supplier.findMany({
    where: {
      tenantId,
      active: true,
    },
    orderBy: {
      name: "asc",
    },
  });
}

// async function create(tenantId, data) {
//   return prisma.supplier.create({
//     data: {
//       tenantId,
//       code: data.code,
//       name: data.name,
//       document: data.document,
//       email: data.email,
//       phone: data.phone,
//     },
//   });
// }

async function create(
  tenantId,
  data
) {

  const sequence =
    await generateSequence(
      tenantId,
      ENTITIES.SUPPLIER
    );

  const code =
    generateCode(
      ENTITIES.SUPPLIER,
      sequence
    );

  return prisma.supplier.create({
    data: {

      tenantId,

      sequence,

      code,

      name: data.name,

      document: data.document,

      email: data.email,

      phone: data.phone,

    },
  });

}


async function findById(id, tenantId) {
  return prisma.supplier.findFirst({
    where: {
      id,
      tenantId,
    },
  });
}

async function update(id, tenantId, data) {
  return prisma.supplier.updateMany({
    where: {
      id,
      tenantId,
    },
    data,
  });
}

async function remove(id, tenantId) {
  return prisma.supplier.updateMany({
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
