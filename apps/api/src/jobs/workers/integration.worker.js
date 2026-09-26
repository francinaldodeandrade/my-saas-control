const { Worker } = require("bullmq");

const connection = require("../redis");

const QUEUES = require(
  "../constants/queue-names"
);

const {
  bindWorkerEvents,
} = require("./base.worker");

const worker = new Worker(
  QUEUES.INTEGRATION,

  async (job) => {
    console.log(
      "🔗 Processando integração"
    );

    console.log(job.data);
  },

  {
    connection,
    concurrency: 5,
  }
);

bindWorkerEvents(worker);

module.exports = worker;
