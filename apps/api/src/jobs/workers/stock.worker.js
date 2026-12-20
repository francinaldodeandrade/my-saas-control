const { Worker } = require("bullmq");

const connection = require("../redis");

const QUEUES = require(
  "../constants/queue-names"
);

const {
  receivePurchase,
} = require(
  "../../modules/purchasing/services/purchase-receive.service"
);

const {
  shipSale,
} = require(
  "../../modules/sales/services/sales-ship.service"
);

const {
  alreadyProcessed,
  registerExecution,
} = require("../helpers/idempotency");

const {
  bindWorkerEvents,
} = require("./base.worker");

const worker = new Worker(
  QUEUES.STOCK,

  async (job) => {

    const {
      tenantId,
      referenceType,
      referenceId,
    } = job.data;

    console.log(
      `📦 JOB RECEBIDO: ${job.name}`
    );

    const exists =
      await alreadyProcessed(
        QUEUES.STOCK,
        referenceType,
        referenceId
      );

    if (exists) {

      console.log(
        `⚠️ Job idempotente ignorado: ${referenceType} ${referenceId}`
      );

      return;
    }

    try {

      if (
        job.name ===
        "purchase-receive"
      ) {

        console.log(
          `✅ Executando recebimento do pedido ${referenceId}`
        );

        await receivePurchase(
          job.data
        );

      } else if (
        job.name ===
        "sales-ship"
      ) {

        console.log(
          `🚚 Expedição da venda ${referenceId}`
        );

        await shipSale(
          job.data
        );

      } else {

        console.warn(
          `⚠️ Job não suportado: ${job.name}`
        );

        return;

      }

      await registerExecution(
        tenantId,
        QUEUES.STOCK,
        referenceType,
        referenceId
      );

      console.log(
        `✅ Execução registrada: ${referenceId}`
      );

    } catch (error) {

      console.error(
        "❌ Erro no processamento:",
        error
      );

      throw error;
    }

  },

  {
    connection,
    concurrency: 1,
  }
);

bindWorkerEvents(worker);

setInterval(() => {
  console.log(
    "💓 Stock Worker Alive",
    new Date().toISOString()
  );
}, 60000);

module.exports = worker;
