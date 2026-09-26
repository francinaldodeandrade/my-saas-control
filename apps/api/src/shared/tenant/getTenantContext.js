const prisma = require(
  "../../infrastructure/prisma/client"
);

async function getTenantContext(
  tenantId
) {

  const tenant =
    await prisma.tenant.findUnique({
      where: {
        id: tenantId,
      },

      include: {
        plan: true,
      },
    });

  const settings =
    await prisma.tenantSettings
      .findUnique({
        where: {
          tenantId,
        },
      });

  return {
    tenant,
    settings,
  };
}

module.exports =
  getTenantContext;