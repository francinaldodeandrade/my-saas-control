const prisma = require(
  "../../src/infrastructure/prisma/client"
);

const {
  previewReconciliation,
} = require(
  "../../src/modules/inventory/stock-balance/services/stock-balance-reconciliation.service"
);

async function main() {
  const tenantId = process.argv[2];

  if (!tenantId) {
    console.error(
      "Informe o tenantId como argumento."
    );

    console.error(
      "Uso: node scripts/inventory/preview-stock-balances.js TENANT_ID"
    );

    process.exitCode = 1;
    return;
  }

  console.log(
    "\n=== SIMULAÇÃO DE RECONCILIAÇÃO ==="
  );

  console.log("Tenant:", tenantId);

  console.log(
    "Modo: somente leitura\n"
  );

  const result =
    await previewReconciliation(tenantId);

  console.log(
    "Grupos de movimentações:",
    result.totalMovementsGroups
  );

  console.log(
    "Diferenças encontradas:",
    result.differencesCount
  );

  if (result.differences.length > 0) {
    console.table(
      result.differences.map((item) => ({
        productId: item.productId,
        warehouseId: item.warehouseId,
        saldoAtual: item.currentQuantity,
        saldoEsperado: item.expectedQuantity,
        reservado: item.reservedQuantity,
        disponivelAtual: item.currentAvailable,
        disponivelEsperado: item.expectedAvailable,
        diferenca: item.difference,
      }))
    );
  } else {
    console.log(
      "Nenhuma diferença encontrada."
    );
  }

  console.log(
    "\nNenhum registro foi alterado."
  );
}

main()
  .catch((error) => {
    console.error(
      "Erro na simulação:",
      error
    );

    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
