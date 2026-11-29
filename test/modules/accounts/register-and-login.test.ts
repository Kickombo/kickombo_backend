import { afterAll, beforeAll, beforeEach, describe, expect, it } from "vitest";
import { AuthClient } from "../../support/AuthClient";
import { DatabaseCleaner } from "../../support/DatabaseCleaner";
import { TestServer } from "../../support/TestServer";

let server: TestServer;
let auth: AuthClient;

beforeAll(async () => {
  server = await TestServer.start();
  auth = new AuthClient(server);
});
afterAll(() => server.close());
beforeEach(() => DatabaseCleaner.clean());

describe("POST /api/auth/register", () => {
  it("creates the account and signs it in", async () => {
    const response = await auth.register({ email: " Ada@Kickombo.TEST " });

    expect(response.status).toBe(201);
    expect(response.body).toMatchObject({ success: true, code: "USER_REGISTERED" });
    const { user, access_token, refresh_token } = response.body.data;
    expect(user).toMatchObject({ email: "ada@kickombo.test", username: "ada", display_name: "Ada", email_verified: false, is_premium: false });
    expect(user).not.toHaveProperty("password");
    expect(user).not.toHaveProperty("password_hash");
    expect(access_token).toEqual(expect.any(String));
    expect(refresh_token).toEqual(expect.any(String));
  });

  it("refuses a taken email or username", async () => {
    await auth.register();
    expect((await auth.register({ username: "other" })).body.code).toBe("USER_ALREADY_EXISTS");
    expect((await auth.register({ email: "other@kickombo.test", username: "ADA" })).status).toBe(409);
  });

  it("lists every missing field at once", async () => {
    const response = await server.http().post("/api/auth/register").send({ email: "x@kickombo.test" });
    expect(response.status).toBe(422);
    expect(response.body.details).toEqual([
      { field: "username", rule: "required" },
      { field: "password", rule: "required" },
    ]);
  });

  it.each([
    [{ email: "not-an-email" }, "USER_INVALID_EMAIL"],
    [{ username: "a b" }, "USER_INVALID_USERNAME"],
    [{ password: "short" }, "USER_INVALID_PASSWORD"],
    [{ display_name: "x".repeat(51) }, "USER_INVALID_DISPLAY_NAME"],
  ])("rejects %o with %s", async (overrides, code) => {
    const response = await auth.register(overrides);
    expect(response.status).toBe(400);
    expect(response.body.code).toBe(code);
  });
});

describe("POST /api/auth/login", () => {
  beforeEach(() => auth.register());

  it("signs in with any letter case in the email", async () => {
    const response = await auth.login("ADA@kickombo.test");
    expect(response.status).toBe(200);
    expect(response.body.code).toBe("USER_LOGGED_IN");
    expect(response.body.data.user.username).toBe("ada");
  });

  it("gives the same answer for a wrong password and an unknown email", async () => {
    const wrongPassword = await auth.login(undefined, "wrong-password");
    const unknownEmail = await auth.login("nobody@kickombo.test");
    expect(wrongPassword.status).toBe(401);
    expect(unknownEmail.status).toBe(401);
    expect(wrongPassword.body.code).toBe("AUTH_INVALID_CREDENTIALS");
    expect(unknownEmail.body.code).toBe("AUTH_INVALID_CREDENTIALS");
  });

  it("returns an access token the rest of the API accepts", async () => {
    const { access_token } = await auth.signIn();
    const profile = await server.http().get("/api/users/profile").set("Authorization", `Bearer ${access_token}`);
    expect(profile.status).toBe(200);
    expect(profile.body.data).toMatchObject({ username: "ada", is_verified: false });

    const me = await server.http().post("/api/graphql").set("Authorization", `Bearer ${access_token}`).send({ query: "{ me { username } }" });
    expect(me.body.data.me).toEqual({ username: "ada" });
  });

  it("rejects a missing or forged token", async () => {
    expect((await server.http().get("/api/users/profile")).body.code).toBe("AUTH_TOKEN_MISSING");
    const forged = await server.http().get("/api/users/profile").set("Authorization", "Bearer not.a.token");
    expect(forged.status).toBe(401);
    expect(forged.body.code).toBe("AUTH_TOKEN_INVALID");
  });
});
