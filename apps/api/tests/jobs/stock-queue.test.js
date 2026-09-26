const stockQueue = require(
  "../../src/jobs/queues/stock.queue"
);

describe(
  "Stock Queue",
  () => {

    it(
      "deve adicionar job",
      async () => {

        const job =
          await stockQueue.add(
            "stock-in",
            {
              productId: "123",
            }
          );

        expect(job.id)
          .toBeDefined();

      }
    );

  }
);
