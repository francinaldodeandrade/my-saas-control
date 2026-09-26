function validatePurchaseDestination(
  tenantSettings,
  product,
  warehouse
) {

  if (
    product.productType ===
    "RAW_MATERIAL"
  ) {

    if (
      !tenantSettings
        .allowRawMaterialPurchase
    ) {

      throw new Error(
        "Tenant não permite compra de matéria prima"
      );
    }

    if (
      warehouse.warehouseType !==
      "RAW_MATERIAL"
    ) {

      throw new Error(
        "Matéria prima deve entrar em estoque de matéria prima"
      );
    }
  }

  if (
    product.productType ===
    "FINISHED_PRODUCT"
  ) {

    if (
      !tenantSettings
        .allowFinishedProductPurchase
    ) {

      throw new Error(
        "Tenant não permite compra de produto acabado"
      );
    }
  }

  return true;
}

module.exports = {
  validatePurchaseDestination,
};
