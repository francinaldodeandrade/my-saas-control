require(
  "./jobs/workers/email.worker"
);

require(
  "./jobs/workers/report.worker"
);

require(
  "./jobs/workers/stock.worker"
);

require(
  "./jobs/workers/integration.worker"
);

console.log(
  "🚀 All workers started"
);

console.log(
  "🚀 Workers iniciados com sucesso"
);

process.on(
  "uncaughtException",
  error => {
    console.error(
      "❌ Uncaught Exception",
      error
    );
  }
);

process.on(
  "unhandledRejection",
  error => {
    console.error(
      "❌ Unhandled Rejection",
      error
    );
  }
);

process.on(
  "SIGTERM",
  () => {
    console.log(
      "🛑 Worker finalizado"
    );

    process.exit(0);
  }
);