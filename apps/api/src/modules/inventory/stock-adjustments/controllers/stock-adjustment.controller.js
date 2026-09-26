const service = require(
  "../services/stock-adjustment.service"
);

async function create(
  req,
  res
) {

  const adjustment =
    await service.create(
      req.user.tenantId,
      req.body
    );

  return res.status(201).json(
    adjustment
  );

}

module.exports = {
  create,
};
