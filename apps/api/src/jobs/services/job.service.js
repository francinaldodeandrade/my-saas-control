const emailQueue = require(
  "../queues/email.queue"
);

const stockQueue = require(
  "../queues/stock.queue"
);

const retries = require(
  "../helpers/retries"
);

async function enqueueEmail(
  jobName,
  payload
) {

  return emailQueue.add(
    jobName,
    payload,
    {
      jobId: `${jobName}-${Date.now()}`,
      ...retries,
    }
  );
}

async function enqueueStock(
  jobName,
  payload,
  referenceId
) {

  return stockQueue.add(
    jobName,
    payload,
    {
      jobId: `${jobName}-${referenceId}`,
      ...retries,
    }
  );
}

module.exports = {
  enqueueEmail,
  enqueueStock,
};
