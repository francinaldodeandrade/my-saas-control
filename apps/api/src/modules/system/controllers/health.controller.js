async function workers(
  req,
  res
) {
  return res.json({
    status: "ok",
    worker: true,
    timestamp:
      new Date().toISOString(),
  });
}

module.exports = {
  workers,
};