const prisma = require(
  "../../infrastructure/prisma/client"
);

async function alreadyProcessed(
  queue,
  referenceType,
  referenceId
) {
  const execution =
    await prisma.jobExecution.findUnique({
      where: {
        queue_referenceType_referenceId: {
          queue,
          referenceType,
          referenceId,
        },
      },
    });

  return !!execution;
}

async function registerExecution(
  tenantId,
  queue,
  referenceType,
  referenceId
) {
  return prisma.jobExecution.create({
    data: {
      tenantId,
      queue,
      referenceType,
      referenceId,
    },
  });
}

module.exports = {
  alreadyProcessed,
  registerExecution,
};
