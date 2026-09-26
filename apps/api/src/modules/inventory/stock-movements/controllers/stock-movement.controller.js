const service = require(
  "../services/stock-movement.service"
);

async function list(req, res) {
  const data = await service.list(
    req.user.tenantId
  );

  return res.json(data);
}

async function create(req, res) {
  const movement = await service.create(
    req.user.tenantId,
    req.body
  );

  return res.status(201).json(movement);
}

module.exports = {
  list,
  create,
};
