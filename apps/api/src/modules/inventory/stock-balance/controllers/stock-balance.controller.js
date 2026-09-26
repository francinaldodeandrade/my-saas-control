const service = require(
  "../services/stock-balance.service"
);

async function getBalance(req, res) {

  const result =
    await service.getBalance(
      req.user.tenantId,
      req.params.productId
    );

  return res.json(result);
}

module.exports = {
  getBalance,
};
