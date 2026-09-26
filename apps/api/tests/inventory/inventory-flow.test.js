const request = require("supertest");
const app = require("../../src/app");

describe("Inventory Flow", () => {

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

  it("deve autenticar", () => {

    expect(token).toBeDefined();

  });

});
