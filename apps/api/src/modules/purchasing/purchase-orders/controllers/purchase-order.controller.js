const service = require(
  "../services/purchase-order.service"
);

async function list(
  req,
  res
) {

  const orders =
    await service.list(
      req.user.tenantId
    );

  return res.json(
    orders
  );

}

async function create(
  req,
  res
) {

  const order =
    await service.create(
      req.user.tenantId,
      req.body
    );

  return res
    .status(201)
    .json(order);

}

async function findById(
  req,
  res
) {

  const order =
    await service.findById(
      req.params.id,
      req.user.tenantId
    );

  return res.json(
    order
  );

}

async function update(
  req,
  res
) {

  await service.update(
    req.params.id,
    req.user.tenantId,
    req.body
  );

  return res.json({
    message:
      "Pedido atualizado",
  });

}

async function remove(
  req,
  res
) {

  await service.remove(
    req.params.id,
    req.user.tenantId
  );

  return res.json({
    message:
      "Pedido removido",
  });

}

async function receive(
  req,
  res
) {

  await service.receive(
    req.params.id,
    req.user.tenantId
  );

  return res.json({
    message:
      "Recebimento enviado para fila",
  });

}

module.exports = {

  list,

  create,

  findById,

  update,

  remove,
  
  receive,

};
