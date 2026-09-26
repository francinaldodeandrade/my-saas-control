const request = require("supertest");
const app = require("../../src/app");

describe("Warehouses", () => {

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

  it("deve listar depósitos", async () => {

    const response = await request(app)
      .get("/warehouses")
      .set(
        "Authorization",
        `Bearer ${token}`
      );

    console.log(response.body);

expect(response.statusCode)
  .toBe(200);

    expect(Array.isArray(response.body))
      .toBe(true);

  });

});
