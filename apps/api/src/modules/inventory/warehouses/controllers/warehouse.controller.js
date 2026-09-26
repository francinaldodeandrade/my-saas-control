const service = require("../services/warehouse.service");

async function list(req, res) {
  const data = await service.list(
    req.user.tenantId
  );

  return res.json(data);
}

async function create(req, res) {
  const warehouse = await service.create(
    req.user.tenantId,
    req.body
  );

  return res.status(201).json(warehouse);
}

async function findById(req, res) {
  const warehouse = await service.findById(
    req.params.id,
    req.user.tenantId
  );

  return res.json(warehouse);
}

async function update(req, res) {
  await service.update(
    req.params.id,
    req.user.tenantId,
    req.body
  );

  return res.json({
    message: "Depósito atualizado"
  });
}

async function remove(req, res) {
  await service.remove(
    req.params.id,
    req.user.tenantId
  );

  return res.json({
    message: "Depósito removido"
  });
}

module.exports = {
  list,
  create,
  findById,
  update,
  remove,
};
