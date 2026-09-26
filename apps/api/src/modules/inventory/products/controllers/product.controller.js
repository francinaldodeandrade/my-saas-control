const service = require("../services/product.service");

async function list(req, res) {
  const products = await service.list(
    req.user.tenantId
  );

  return res.json(products);
}

async function create(req, res) {
  const product = await service.create(
    req.user.tenantId,
    req.body
  );

  return res.status(201).json(product);
}

async function findById(req, res) {
  const product = await service.findById(
    req.params.id,
    req.user.tenantId
  );

  return res.json(product);
}

async function update(req, res) {
  await service.update(
    req.params.id,
    req.user.tenantId,
    req.body
  );

  return res.json({
    message: "Produto atualizado",
  });
}

async function remove(req, res) {
  await service.remove(
    req.params.id,
    req.user.tenantId
  );

  return res.json({
    message: "Produto removido",
  });
}

module.exports = {
  list,
  create,
  findById,
  update,
  remove,
};