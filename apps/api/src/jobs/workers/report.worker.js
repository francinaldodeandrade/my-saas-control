const { Worker } = require("bullmq");

const connection = require("../redis");

const QUEUES = require(
  "../constants/queue-names"
);

const {
  bindWorkerEvents,
} = require("./base.worker");

const worker = new Worker(
  QUEUES.REPORT,

  async (job) => {
    console.log(
      "📄 Gerando relatório"
    );

    console.log(job.data);
  },

  {
    connection,
    concurrency: 2,
  }
);

bindWorkerEvents(worker);

module.exports = worker;
