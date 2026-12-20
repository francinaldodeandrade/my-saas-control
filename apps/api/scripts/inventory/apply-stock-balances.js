const prisma = require(
  "../../src/infrastructure/prisma/client"
);

const {
  previewReconciliation,
  reconcileBalances,
} = require(
  "../../src/modules/inventory/stock-balance/services/stock-balance-reconciliation.service"
);

const TENANT_ID = process.argv[2];

const APPLY_FLAG = "--apply";
const CONFIRM_FLAG = "--confirm-inventory-reconciliation";

const apply = process.argv.includes(APPLY_FLAG);
const confirmed = process.argv.includes(CONFIRM_FLAG);

async function main() {
  if (!TENANT_ID || TENANT_ID.startsWith("--")) {
    throw new Error(
      "Informe o tenantId como primeiro argumento."
    );
  }

  console.log("\n==================================");
  console.log(" RECONCILIAÇÃO DE ESTOQUE");
  console.log("==================================");

  console.log("Tenant:", TENANT_ID);

  console.log(
    "Modo:",
    apply ? "APLICAÇÃO" : "SIMULAÇÃO"
  );

  // 1. Simulação obrigatória
  console.log("\nCalculando saldos...");

  const preview =
    await previewReconciliation(TENANT_ID);

  console.log(
    "Grupos encontrados:",
    preview.totalMovementsGroups
  );

  console.log(
    "Diferenças encontradas:",
    preview.differencesCount
  );

  // 2. Exibir diferenças
  if (preview.differences.length > 0) {
    console.table(
      preview.differences.map((item) => ({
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

  // 3. Identificar saldos disponíveis negativos
  const invalidBalances =
    preview.differences.filter(
      (item) =>
        !Number.isFinite(item.expectedAvailable) ||
        item.expectedAvailable < 0
    );

  if (invalidBalances.length > 0) {
    console.error(
      "\nERRO: Existem saldos disponíveis inválidos."
    );

    console.table(invalidBalances);

    throw new Error(
      "Reconciliação bloqueada por saldo disponível inválido."
    );
  }

  // 4. Modo somente leitura
  if (!apply) {
    console.log(
      "\nSIMULAÇÃO FINALIZADA."
    );

    console.log(
      "Nenhum registro foi alterado."
    );

    console.log(
      "\nPara aplicar, execute com --apply e confirmação explícita."
    );

    return;
  }

  // 5. Confirmação obrigatória
  if (!confirmed) {
    throw new Error(
      "Aplicação bloqueada. Informe --confirm-inventory-reconciliation."
    );
  }

  // 6. Aplicação
  console.log(
    "\nIniciando reconciliação..."
  );

  const result =
    await reconcileBalances(
      TENANT_ID,
      {
        dryRun: false,
      }
    );

  console.log(
    "\nRECONCILIAÇÃO CONCLUÍDA"
  );

  console.log(
    "Registros criados:",
    result.created
  );

  console.log(
    "Registros atualizados:",
    result.updated
  );

  console.log(
    "Total processado:",
    result.total
  );

  // 7. Conferência após aplicação
  const verification =
    await previewReconciliation(TENANT_ID);

  console.log(
    "\nDiferenças restantes:",
    verification.differencesCount
  );

  if (verification.differencesCount > 0) {
    console.warn(
      "ATENÇÃO: Ainda existem diferenças. Verifique antes de continuar."
    );

    process.exitCode = 2;
  } else {
    console.log(
      "Saldos reconciliados com o histórico."
    );
  }
}

main()
  .catch((error) => {
    console.error(
      "\nERRO NA RECONCILIAÇÃO:",
      error
    );

    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });