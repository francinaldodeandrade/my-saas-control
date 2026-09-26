function canReceiveProduct(
  tenant,
  product,
  warehouse
) {

  if (
    product.productType ===
      "RAW_MATERIAL" &&
    warehouse.warehouseType !==
      "RAW_MATERIAL"
  ) {

    throw new Error(
      "Destino inválido para matéria prima"
    );
  }

  if (
    product.productType ===
      "FINISHED_PRODUCT" &&
    warehouse.warehouseType ===
      "RAW_MATERIAL"
  ) {

    throw new Error(
      "Produto acabado não pode entrar em estoque de matéria prima"
    );
  }

  return true;
}

module.exports = {
  canReceiveProduct,
};
