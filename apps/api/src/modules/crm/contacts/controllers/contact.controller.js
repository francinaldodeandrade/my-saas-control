const service = require("../services/contact.service");

async function list(req, res) {
  const contacts = await service.list();

  return res.json(contacts);
}

async function create(req, res) {
  const contact = await service.create(req.user.tenantId, req.body);

  return res.status(201).json(contact);
}

async function findById(req, res) {
  const contact = await service.findById(
    req.params.id
  );

  return res.json(contact);
}

async function update(req, res) {
  await service.update(
    req.params.id,
    req.body
  );

  return res.json({
    message: "Contato atualizado",
  });
}

async function remove(req, res) {
  await service.remove(req.params.id);

  return res.json({
    message: "Contato removido",
  });
}

module.exports = {
  list,
  create,
  findById,
  update,
  remove,
};
