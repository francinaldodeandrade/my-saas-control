const service = require(
  "../services/sales-order.service"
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
      "Pedido cancelado",
  });

}

async function ship(
  req,
  res
) {

  await service.ship(
    req.params.id,
    req.user.tenantId
  );

  return res.json({
    message:
      "Expedição enviada para fila",
  });

}

module.exports = {

  list,

  create,

  findById,

  update,

  remove,
  
  ship,
}
