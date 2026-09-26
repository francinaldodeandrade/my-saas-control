const {
  enqueueEmail,
  enqueueStock,
} = require(
  "../../../jobs/services/job.service"
);

async function email(req, res) {

  const job = await enqueueEmail(
    "welcome-email",
    {
      email: "admin@saasdev.local",
      name: "Administrador SaaS.Dev",
    }
  );

  return res.status(201).json({
    message: "Job enviado",
    jobId: job.id,
  });
}

async function stockTest(req, res) {

  const job = await enqueueStock(
    "stock-in",
    {
      tenantId:
        "5e8e2695-d596-490f-8ab4-45387f5a7a4a",

      referenceType: "TEST",

      referenceId: "123",
    },

    "123"
  );

  return res.status(201).json({
    message: "Stock Job enviado",
    jobId: job.id,
  });
}

module.exports = {
  email,
  stockTest,
};
