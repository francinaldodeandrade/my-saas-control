const request = require("supertest");
const app = require("../../src/app");

describe("Stock Balance", () => {

  let token;

  beforeAll(async () => {

    const login = await request(app)
      .post("/auth/login")
      .send({
        email: "admin@saasdev.local",
        password: "123456"
      });

    token = login.body.token;

  });

  it("não deve permitir acesso sem id", async () => {

    const response = await request(app)
      .get("/stock-balance")
      .set(
        "Authorization",
        `Bearer ${token}`
      );

    expect(response.statusCode)
      .toBeGreaterThanOrEqual(400);

  });

});
