const prisma = require("../../../../infrastructure/prisma/client");

async function getBalance(
  tenantId,
  productId
) {
  const movements =
    await prisma.stockMovement.findMany({
      where: {
        tenantId,
        productId,
      },
    });

  let balance = 0;

  for (const movement of movements) {

    if (movement.type === "IN") {
      balance += movement.quantity;
    }

    if (movement.type === "OUT") {
      balance -= movement.quantity;
    }

    if (movement.type === "ADJUSTMENT") {
      balance += movement.quantity;
    }
  }

  const product =
    await prisma.product.findFirst({
      where: {
        id: productId,
        tenantId,
      },
    });

  return {
    productId,
    code: product.code,
    name: product.name,
    balance,
  };
}

module.exports = {
  getBalance,
};
