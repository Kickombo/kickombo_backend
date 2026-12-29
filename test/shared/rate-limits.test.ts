import { afterAll, beforeAll, beforeEach, describe, expect, it } from "vitest";
import prisma from "@/prisma/client";
import { PostgresCounterStore, SettingsThrottle } from "@/shared/ratelimit";
import { FixedSettings } from "@/shared/settings";
import { AuthClient } from "../support/AuthClient";
import { DatabaseCleaner } from "../support/DatabaseCleaner";
import { MailCatcher } from "../support/MailCatcher";
import { TestServer } from "../support/TestServer";

let server: TestServer;
const settings = new FixedSettings({
  "rate_limits.signup.max": 3,
  "rate_limits.login.max": 2,
  "rate_limits.kick.max": 2,
  "rate_limits.reaction.max": 1,
  "rate_limits.follow.max": 1,
  "rate_limits.report.max": 1,
});
const codeOf = (r: Awaited<ReturnType<TestServer["gql"]>>) => r.errors?.[0]?.extensions;

beforeAll(async () => {
  server = await TestServer.start({ mailer: new MailCatcher(), settings, throttle: new SettingsThrottle(new PostgresCounterStore(prisma), settings) });
});
afterAll(() => server.close());
beforeEach(() => DatabaseCleaner.clean());

describe("rate limits", () => {
  it("limits sign-ups and sign-ins per address, saying when to try again", async () => {
    const auth = new AuthClient(server);
    for (const name of ["ada", "bob", "cyd"]) expect((await auth.register({ email: `${name}@kickombo.test`, username: name })).status).toBe(201);
    const fourth = await auth.register({ email: "dee@kickombo.test", username: "dee" });
    expect(fourth.status).toBe(429);
    expect(fourth.body.code).toBe("RATE_LIMITED");
    expect(fourth.body.details.retry_after_seconds).toBeGreaterThan(0);
    expect(fourth.body.details.retry_after_seconds).toBeLessThanOrEqual(3600);

    const login = () => server.http().post("/api/auth/login").send({ email: "ada@kickombo.test", password: "wrong-Pass1" });
    expect((await login()).body.code).toBe("AUTH_INVALID_CREDENTIALS");
    expect((await login()).body.code).toBe("AUTH_INVALID_CREDENTIALS");
    expect((await login()).body.code).toBe("RATE_LIMITED"); // guessing stops here
  });

  it("limits posting, reactions, follows and reports per person, each on its own", async () => {
    const auth = new AuthClient(server);
    const a = (await auth.register({ email: "ada@kickombo.test", username: "ada" })).body.data;
    const b = (await auth.register({ email: "bob@kickombo.test", username: "bob" })).body.data;
    const post = (token: string) => server.gql(`mutation { createKick(input: { content: "hi" }) { id } }`, {}, token);

    const first = (await post(a.access_token)).data.createKick.id;
    await post(a.access_token);
    expect(codeOf(await post(a.access_token))).toMatchObject({ code: "RATE_LIMITED", details: { retry_after_seconds: expect.any(Number) } });
    expect((await post(b.access_token)).data.createKick.id).toBeDefined(); // bob has his own count

    const react = (type: string) => server.gql(`mutation($k: ID!) { react(kick_id: $k, type: ${type}) { id } }`, { k: first }, b.access_token);
    await react("LIKE");
    expect(codeOf(await react("AGREE"))?.code).toBe("RATE_LIMITED");

    const follow = () => server.gql(`mutation($id: ID!) { follow(user_id: $id) }`, { id: a.user.id }, b.access_token);
    await follow();
    expect(codeOf(await follow())?.code).toBe("RATE_LIMITED");

    const report = () => server.http().post("/api/reports").set("Authorization", `Bearer ${b.access_token}`).send({ user_id: a.user.id, reason: "SPAM" });
    expect((await report()).status).toBe(201);
    expect((await report()).status).toBe(429);
  });

  it("clears windows that ended long ago", async () => {
    const store = new PostgresCounterStore(prisma);
    await store.hit("kick:old", new Date("2026-01-01T00:00:00Z"));
    await store.hit("kick:new", new Date());
    await store.clearBefore(new Date(Date.now() - 86_400_000));
    expect((await prisma.rateLimitCounter.findMany()).map((r) => r.key)).toEqual(["kick:new"]);
  });
});
