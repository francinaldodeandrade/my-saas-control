const service = require(
  "../services/stock-transfer.service"
);

async function create(
  req,
  res
) {

  const transfer =
    await service.create(
      req.user.tenantId,
      req.body
    );

  return res.status(201).json(
    transfer
  );

}

module.exports = {
  create,
};