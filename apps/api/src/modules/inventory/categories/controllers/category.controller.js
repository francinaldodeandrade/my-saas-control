const service = require("../services/category.service");

async function list(req, res) {
  const categories = await service.list(
    req.user.tenantId
  );

  return res.json(categories);
}

async function create(req, res) {
  const category = await service.create(
    req.user.tenantId,
    req.body
  );

  return res.status(201).json(category);
}

async function findById(req, res) {
  const category = await service.findById(
    req.params.id,
    req.user.tenantId
  );

  return res.json(category);
}

async function update(req, res) {
  await service.update(
    req.params.id,
    req.user.tenantId,
    req.body
  );

  return res.json({
    message: "Categoria atualizada",
  });
}

async function remove(req, res) {
  await service.remove(
    req.params.id,
    req.user.tenantId
  );

  return res.json({
    message: "Categoria removida",
  });
}

module.exports = {
  list,
  create,
  findById,
  update,
  remove,
};