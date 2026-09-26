const prisma = require(
  "../../infrastructure/prisma/client"
);

async function create(data) {

  return prisma.auditLog.create({
    data: {

      tenantId: data.tenantId,

      userId: data.userId,

      action: data.action,

      entity: data.entity,

      recordId: data.recordId,

      payload: data.payload
        ? JSON.stringify(data.payload)
        : null,

    },
  });

}

