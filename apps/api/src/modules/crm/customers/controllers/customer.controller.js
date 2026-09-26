const service = require("../services/customer.service");

async function list(req, res) {
  const customers = await service.list(
    req.user.tenantId
  );

  return res.json(customers);
}

async function create(req, res) {
  const customer = await service.create(
    req.user.tenantId,
    req.body
  );

  return res.status(201).json(customer);
}

async function findById(req, res) {
  const customer = await service.findById(
    req.params.id,
    req.user.tenantId
  );

  return res.json(customer);
}

async function update(req, res) {
  await service.update(
    req.params.id,
    req.user.tenantId,
    req.body
  );

  return res.json({
    message: "Cliente atualizado",
  });
}

async function remove(req, res) {
  await service.remove(
    req.params.id,
    req.user.tenantId
  );

  return res.json({
    message: "Cliente removido",
  });
}

module.exports = {
  list,
  create,
  findById,
  update,
  remove,
};
