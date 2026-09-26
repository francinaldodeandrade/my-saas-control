const { Queue } = require("bullmq");

const connection = require("../redis");

const QUEUES = require(
  "../constants/queue-names"
);

module.exports = new Queue(
  QUEUES.EMAIL,
  { connection }
);
