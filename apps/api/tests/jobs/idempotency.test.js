const {
  alreadyProcessed,
} = require(
  "../../src/jobs/helpers/idempotency"
);

describe(
  "Idempotency",
  () => {

    it(
      "deve exportar helper",
      () => {

        expect(
          typeof alreadyProcessed
        ).toBe("function");

      }
    );

  }
);
