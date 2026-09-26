function validatePurchaseProduct(
  settings,
  product
) {

  if (
    product.productType ===
    "RAW_MATERIAL" &&
    !settings.allowRawMaterialPurchase
  ) {

    throw new Error(
      "Compra de matéria-prima não permitida"
    );

  }

  if (
    product.productType ===
    "FINISHED_PRODUCT" &&
    !settings.allowFinishedProductPurchase
  ) {

    throw new Error(
      "Compra de produto acabado não permitida"
    );

  }

  return true;
}

module.exports = {
  validatePurchaseProduct,
};
