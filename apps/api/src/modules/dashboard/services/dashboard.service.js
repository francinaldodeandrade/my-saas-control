const prisma = require(
  "../../../infrastructure/prisma/client"
);

async function getStats(
  tenantId
) {
  const [
    customers,
    suppliers,
    products,
    warehouses,
    stockMovements,
  ] = await Promise.all([
    prisma.customer.count({
      where: {
        tenantId,
        active: true,
      },
    }),

    prisma.supplier.count({
      where: {
        tenantId,
        active: true,
      },
    }),

    prisma.product.count({
      where: {
        tenantId,
        active: true,
      },
    }),

    prisma.warehouse.count({
      where: {
        tenantId,
        active: true,
      },
    }),

    prisma.stockMovement.count({
      where: {
        tenantId,
      },
    }),
  ]);

  const latestProducts =
    await prisma.product.findMany({
      where: {
        tenantId,
        active: true,
      },
      take: 5,
      orderBy: {
        createdAt: "desc",
      },
    });

  const latestMovements =
    await prisma.stockMovement.findMany({
      where: {
        tenantId,
      },

      include: {
        product: true,
        warehouse: true,
      },

      take: 10,

      orderBy: {
        createdAt: "desc",
      },
    });

  return {
    kpis: {
      customers,
      suppliers,
      products,
      warehouses,
      stockMovements,
    },

    latestProducts,

    latestMovements,
  };
}

module.exports = {
  getStats,
};
