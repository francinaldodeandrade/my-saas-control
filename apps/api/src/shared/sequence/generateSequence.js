const prisma = require(
  "../../infrastructure/prisma/client"
);

async function generateSequence(
  tenantId,
  entity
) {

  const existing =
    await prisma.sequence.findUnique({
      where: {
        tenantId_entity: {
          tenantId,
          entity,
        },
      },
    });

  if (!existing) {

    const created =
      await prisma.sequence.create({
        data: {
          tenantId,
          entity,
          currentValue: 1,
        },
      });

    return created.currentValue;
  }

  const updated =
    await prisma.sequence.update({
      where: {
        tenantId_entity: {
          tenantId,
          entity,
        },
      },

      data: {
        currentValue: {
          increment: 1,
        },
      },
    });

  return updated.currentValue;
}

module.exports = generateSequence;
