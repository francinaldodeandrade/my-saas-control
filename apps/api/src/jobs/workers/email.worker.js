const { Worker } = require("bullmq");

const connection = require("../redis");

const QUEUES = require(
  "../constants/queue-names"
);

const {
  bindWorkerEvents,
} = require("./base.worker");

const worker = new Worker(
  QUEUES.EMAIL,
  async (job) => {

    console.log(
      "📧 Enviando email"
    );

throw new Error("Teste Failed Job");    
//console.log(job.data);

  },
  {
    connection,
    concurrency: 20,
  }
);

bindWorkerEvents(worker);

module.exports = worker;
