const service = require(
  "../services/dashboard.service"
);

async function getStats(
  req,
  res
) {
  const data =
    await service.getStats(
      req.user.tenantId
    );

  return res.json(data);
}

module.exports = {
  getStats,
};