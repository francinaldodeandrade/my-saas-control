const service = require(
  "../services/inventory-count.service"
);

async function create(
  req,
  res
) {

  const inventory =
    await service.create(
      req.user.tenantId,
      req.body
    );

  return res.json(
    inventory
  );

}

module.exports = {
  create,
};