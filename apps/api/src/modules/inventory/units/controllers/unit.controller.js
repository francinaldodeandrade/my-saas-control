const service = require("../services/unit.service");

async function list(req, res) {
  const units = await service.list(
    req.user.tenantId
  );

  return res.json(units);
}

async function create(req, res) {
  const unit = await service.create(
    req.user.tenantId,
    req.body
  );

  return res.status(201).json(unit);
}

async function findById(req, res) {
  const unit = await service.findById(
    req.params.id,
    req.user.tenantId
  );

  return res.json(unit);
}

async function update(req, res) {
  await service.update(
    req.params.id,
    req.user.tenantId,
    req.body
  );

  return res.json({
    message: "Unidade atualizada",
  });
}

async function remove(req, res) {
  await service.remove(
    req.params.id,
    req.user.tenantId
  );

  return res.json({
    message: "Unidade removida",
  });
}

module.exports = {
  list,
  create,
  findById,
  update,
  remove,
};