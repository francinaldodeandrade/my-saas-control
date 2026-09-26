module.exports = {

  info(data) {
    console.log(
      "[INFO]",
      JSON.stringify(data)
    );
  },

  error(data) {
    console.error(
      "[ERROR]",
      JSON.stringify(data)
    );
  },

};
