function validateSaleTarget(
  tenantSettings,
  target
) {

  if (
    target === "FINAL_CUSTOMER" &&
    !tenantSettings
      .allowFinalCustomerSale
  ) {

    throw new Error(
      "Venda ao consumidor final não permitida"
    );
  }

  return true;
}

module.exports = {
  validateSaleTarget,
};
