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
  return prisma.product.findMany({
    where: {
      tenantId,
      active: true,
    },
    include: {
      category: true,
      unit: true,
    },
    orderBy: {
      sequence: "asc",
    },
  });
}

async function create(
  tenantId,
  data
) {

  const sequence =
    await generateSequence(
      tenantId,
      ENTITIES.PRODUCT
    );

  const code =
    generateCode(
      ENTITIES.PRODUCT,
      sequence
    );

  return prisma.product.create({
    data: {

      tenantId,

      sequence,

      code,

      categoryId:
        data.categoryId,

      unitId:
        data.unitId,

      name:
        data.name,

      description:
        data.description,

      productType:
        data.productType ??
        "FINISHED_PRODUCT",

      costPrice:
        data.costPrice,

      salePrice:
        data.salePrice,

      stockControlled:
        data.stockControlled ??
        true,

    },

    include: {
      category: true,
      unit: true,
    },
  });

}

  // return prisma.product.create({
  //   data: {
  //     tenantId,

  //     sequence: nextSequence,

  //     code,

  //     categoryId: data.categoryId,

  //     unitId: data.unitId,

  //     name: data.name,

  //     description: data.description,

  //     costPrice: data.costPrice,

  //     salePrice: data.salePrice,

  //     stockControlled:
  //       data.stockControlled ?? true,
  //   },

  //   include: {
  //     category: true,
  //     unit: true,
  //   },
  // });


async function findById(id, tenantId) {
  return prisma.product.findFirst({
    where: {
      id,
      tenantId,
    },
    include: {
      category: true,
      unit: true,
    },
  });
}

// async function update(id, tenantId, data) {
//   return prisma.product.updateMany({
//     where: {
//       id,
//       tenantId,
//     },
//     data,
//   });
// }

async function update(
  id,
  tenantId,
  data
) {

  return prisma.product.updateMany({
    where: {
      id,
      tenantId,
    },

    data: {
      categoryId: data.categoryId,

      unitId: data.unitId,

      name: data.name,

      description: data.description,

      productType: data.productType,

      costPrice: data.costPrice,

      salePrice: data.salePrice,

      stockControlled:
        data.stockControlled,

      active: data.active,
    },
  });

}

async function remove(id, tenantId) {
  return prisma.product.updateMany({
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