const { spawnSync } = require("node:child_process");
const { URL } = require("node:url");
const path = require("node:path");
const fs = require("node:fs");

const TEST_DATABASE = "saasdev_test";

const TEST_FILES = [
  "stock-ledger.test.js",
  "stock-concurrency.test.js",
  "stock-transfer.test.js",
  "inventory-count.test.js",
  "purchase-receive.test.js",
  "sales-ship.test.js",
  "stock-reconciliation.test.js",
];

async function main() {
  console.log("\n================================");
  console.log(" TESTES DE INTEGRAÇÃO DO ESTOQUE");
  console.log("================================\n");

  if (!process.env.DATABASE_URL) {
    throw new Error(
      "DATABASE_URL não configurada"
    );
  }

  const url = new URL(process.env.DATABASE_URL);

  // Proteção contra execução no banco principal.
  if (url.pathname !== "/saasdev") {
    throw new Error(
      "A URL original deve apontar para saasdev"
    );
  }

  url.pathname = `/${TEST_DATABASE}`;

  const testDatabaseUrl = url.toString();

  console.log("Banco de testes:", TEST_DATABASE);

  const testDirectory = path.resolve(
    __dirname,
    "../../tests/integration/inventory"
  );

  // Verificar arquivos antes da execução.
  for (const file of TEST_FILES) {
    const fullPath = path.join(
      testDirectory,
      file
    );

    if (!fs.existsSync(fullPath)) {
      throw new Error(
        `Arquivo de teste não encontrado: ${file}`
      );
    }

    const content = fs.readFileSync(
      fullPath,
      "utf8"
    );

    if (!content.trim()) {
      throw new Error(
        `Arquivo de teste vazio: ${file}`
      );
    }
  }

  // Confirmar que o banco conectado é saasdev_test.
  const { PrismaClient } = require("@prisma/client");

  const verificationClient = new PrismaClient({
    datasources: {
      db: {
        url: testDatabaseUrl,
      },
    },
  });

  try {
    const result =
      await verificationClient.$queryRaw`
        SELECT current_database() AS name
      `;

    if (result[0]?.name !== TEST_DATABASE) {
      throw new Error(
        "Banco de testes não confirmado"
      );
    }
  } finally {
    await verificationClient.$disconnect();
  }

  console.log(
    "Conexão com banco de testes confirmada.\n"
  );

  const files = TEST_FILES.map((file) =>
    path.join(testDirectory, file)
  );

  const result = spawnSync(
    process.execPath,
    [
      "--test",
      "--test-concurrency=1",
      ...files,
    ],
    {
      stdio: "inherit",

      env: {
        ...process.env,

        DATABASE_URL: testDatabaseUrl,

        ALLOW_INVENTORY_TESTS: "YES",
      },
    }
  );

  if (result.error) {
    throw result.error;
  }

  if (result.status !== 0) {
    throw new Error(
      `Suíte de testes falhou. Código: ${result.status}`
    );
  }

  console.log(
    "\nTodas as suítes foram executadas com sucesso."
  );
}

main().catch((error) => {
  console.error(
    "\nERRO:",
    error.message
  );

  process.exitCode = 1;
});