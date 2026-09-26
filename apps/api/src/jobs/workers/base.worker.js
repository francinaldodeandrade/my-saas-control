const prisma = require(
  "../../infrastructure/prisma/client"
);

function bindWorkerEvents(worker) {

  worker.on(
    "completed",
    (job) => {

      console.log(
        `✅ ${job.queueName} ${job.id}`
      );

    }
  );

  worker.on(
    "failed",
    async (job, error) => {

      await prisma.failedJob.create({
        data: {
          queue: job.queueName,
          jobId: String(job.id),
          payload: job.data,
          error: error.message,
          stack: error.stack,
          attempts: job.attemptsMade,
        },
      });

      console.error(
        `❌ ${job.queueName} ${job.id}`
      );

    }
  );

}

module.exports = {
  bindWorkerEvents,
};
