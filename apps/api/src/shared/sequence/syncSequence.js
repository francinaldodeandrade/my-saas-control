async function syncProductSequence(
  tenantId
) {

  const maxProduct =
    await prisma.product.aggregate({
      where: {
        tenantId,
      },

      _max: {
        sequence: true,
      },
    });

  await prisma.sequence.upsert({
    where: {
      tenantId_entity: {
        tenantId,
        entity: "PRODUCT",
      },
    },

    create: {
      tenantId,
      entity: "PRODUCT",
      currentValue:
        maxProduct._max.sequence || 0,
    },

    update: {
      currentValue:
        maxProduct._max.sequence || 0,
    },
  });

}