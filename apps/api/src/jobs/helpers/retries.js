module.exports = {

  attempts: 5,

  backoff: {
    type: "exponential",
    delay: 5000,
  },

  removeOnComplete: 500,

  removeOnFail: false,

};
