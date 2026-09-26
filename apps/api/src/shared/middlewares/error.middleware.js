module.exports = (
  error,
  req,
  res,
  next
) => {

  console.error(error);

  return res.status(500).json({
    success: false,
    message: error.message,
  });
};
