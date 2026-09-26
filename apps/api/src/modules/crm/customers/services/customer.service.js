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
  return prisma.customer.findMany({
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
//   return prisma.customer.create({
//     data: {
//       tenantId,
//       name: data.name,
//       document: data.document,
//       email: data.email,
//       phone: data.phone,
//     },
//   });
// }

// const code =
//   `CUS-${String(sequence).padStart(6, "0")}`;


async function create(tenantId, data) {

  const sequence =
    await generateSequence(
      tenantId,
      ENTITIES.CUSTOMER
    );

    const code = 
      generateCode(
        ENTITIES.CUSTOMER,
        sequence
      )


  return prisma.customer.create({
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
  return prisma.customer.findFirst({
    where: {
      id,
      tenantId,
    },
  });
}

async function update(id, tenantId, data) {
  return prisma.customer.updateMany({
    where: {
      id,
      tenantId,
    },
    data,
  });
}

async function remove(id, tenantId) {
  return prisma.customer.updateMany({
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
