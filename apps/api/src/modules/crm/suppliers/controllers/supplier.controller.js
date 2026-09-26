const service = require("../services/supplier.service");

async function list(req, res) {
  const suppliers = await service.list(
    req.user.tenantId
  );

  return res.json(suppliers);
}

async function create(req, res) {
  const supplier = await service.create(
    req.user.tenantId,
    req.body
  );

  return res.status(201).json(supplier);
}

async function findById(req, res) {
  const supplier = await service.findById(
    req.params.id,
    req.user.tenantId
  );

  return res.json(supplier);
}

async function update(req, res) {
  await service.update(
    req.params.id,
    req.user.tenantId,
    req.body
  );

  return res.json({
    message: "Fornecedor atualizado",
  });
}

async function remove(req, res) {
  await service.remove(
    req.params.id,
    req.user.tenantId
  );

  return res.json({
    message: "Fornecedor removido",
  });
}

module.exports = {
  list,
  create,
  findById,
  update,
  remove,
};
``
