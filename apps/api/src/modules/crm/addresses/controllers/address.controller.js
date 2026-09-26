const service = require("../services/address.service");

async function list(req, res) {
  const addresses = await service.list(
    req.user.tenantId
  );

  return res.json(addresses);
}

async function create(req, res) {
  const address = await service.create(
    req.user.tenantId,
    req.body
  );

  return res.status(201).json(address);
}

async function findById(req, res) {
  const address = await service.findById(
    req.params.id,
    req.user.tenantId
  );

  return res.json(address);
}

async function update(req, res) {
  await service.update(
    req.params.id,
    req.user.tenantId,
    req.body
  );

  return res.json({
    message: "Endereço atualizado",
  });
}

async function remove(req, res) {
  await service.remove(
    req.params.id,
    req.user.tenantId
  );

  return res.json({
    message: "Endereço removido",
  });
}

module.exports = {
  list,
  create,
  findById,
  update,
  remove,
};
