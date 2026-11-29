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
beforeEach(async () => {
  await DatabaseCleaner.clean();
  await auth.register();
});

describe("refresh", () => {
  it("swaps the refresh token for a new pair", async () => {
    const phone = await auth.signIn();
    const response = await auth.refresh(phone.refresh_token);

    expect(response.status).toBe(200);
    expect(response.body.code).toBe("TOKENS_REFRESHED");
    expect(response.body.data.refresh_token).not.toBe(phone.refresh_token);
    expect((await auth.sessions(response.body.data.access_token)).status).toBe(200);
  });

  it("revokes the session when an old refresh token is used again", async () => {
    const phone = await auth.signIn();
    const fresh = (await auth.refresh(phone.refresh_token)).body.data;

    const replay = await auth.refresh(phone.refresh_token);
    expect(replay.status).toBe(401);
    expect(replay.body.code).toBe("AUTH_TOKEN_INVALID");

    // The legitimate holder is signed out too: the session is burnt
    expect((await auth.refresh(fresh.refresh_token)).status).toBe(401);
    expect((await auth.sessions(fresh.access_token)).status).toBe(401);
  });

  it("rejects an unknown or missing refresh token", async () => {
    expect((await auth.refresh("made-up")).body.code).toBe("AUTH_TOKEN_INVALID");
    expect((await server.http().post("/api/auth/refresh").send({})).status).toBe(422);
  });
});

describe("devices", () => {
  it("lists each signed-in device and marks the current one", async () => {
    const phone = await auth.signIn("Phone");
    await auth.signIn("Laptop");

    const response = await auth.sessions(phone.access_token);
    expect(response.status).toBe(200);
    const sessions = response.body.data as { user_agent: string; current: boolean }[];
    // Registering signed in a device too (supertest sends no user agent)
    expect(sessions.map((s) => s.user_agent ?? "registration").sort()).toEqual(["Laptop", "Phone", "registration"]);
    expect(sessions.find((s) => s.current)?.user_agent).toBe("Phone");
    expect(sessions[0]).not.toHaveProperty("refresh_token_hash");
  });

  it("logging out one device leaves the other signed in, at once", async () => {
    const phone = await auth.signIn("Phone");
    const laptop = await auth.signIn("Laptop");

    const logout = await auth.logout(phone.access_token);
    expect(logout.status).toBe(200);
    expect(logout.body.code).toBe("LOGGED_OUT");

    expect((await auth.sessions(phone.access_token)).status).toBe(401);
    expect((await auth.refresh(phone.refresh_token)).status).toBe(401);
    expect((await auth.sessions(laptop.access_token)).status).toBe(200);
  });

  it("signs another device out by its id", async () => {
    const phone = await auth.signIn("Phone");
    const laptop = await auth.signIn("Laptop");
    const laptopId = (await auth.sessions(laptop.access_token)).body.data.find((s: { current: boolean }) => s.current).id;

    const response = await auth.revoke(phone.access_token, laptopId);
    expect(response.status).toBe(200);
    expect(response.body.code).toBe("SESSION_REVOKED");
    expect((await auth.sessions(laptop.access_token)).status).toBe(401);
  });

  it("can't sign out someone else's device", async () => {
    const ada = await auth.signIn();
    await auth.register({ email: "bob@kickombo.test", username: "bob" });
    const bob = (await auth.login("bob@kickombo.test")).body.data;
    const bobSessionId = (await auth.sessions(bob.access_token)).body.data[0].id;

    const response = await auth.revoke(ada.access_token, bobSessionId);
    expect(response.status).toBe(404);
    expect((await auth.sessions(bob.access_token)).status).toBe(200);
  });
});
