const emailQueue = require(
  "../../src/jobs/queues/email.queue"
);

describe(
  "Email Queue",
  () => {

    it(
      "deve adicionar job",
      async () => {

        const job =
          await emailQueue.add(
            "test-email",
            {
              email:
                "admin@saasdev.local",
            }
          );

        expect(job.id)
          .toBeDefined();

      }
    );

  }
);
