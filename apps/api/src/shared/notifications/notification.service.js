const {
  enqueueEmail,
} = require(
  "../../jobs/services/job.service"
);

async function notifyEmail(
  payload
) {

  return enqueueEmail(
    "notification-email",
    payload
  );

}

module.exports = {
  notifyEmail,
};