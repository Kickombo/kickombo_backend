import { afterAll, beforeAll, beforeEach, describe, expect, it } from "vitest";
import prisma from "@/prisma/client";
import { AuthClient } from "../../support/AuthClient";
import { DatabaseCleaner } from "../../support/DatabaseCleaner";
import { MailCatcher } from "../../support/MailCatcher";
import { TestServer } from "../../support/TestServer";

let server: TestServer;
const u: Record<string, { id: string; token: string }> = {};
const PASSWORD = "Str0ng-pass!";

const http = (name: string | null, method: "get" | "post" | "delete", path: string, body?: object) => {
  const req = server.http()[method](path);
  if (name) req.set("Authorization", `Bearer ${u[name]!.token}`);
  return body ? req.send(body) : req;
};
const report = (name: string, body: object) => http(name, "post", "/api/reports", body);
const kick = async (name: string, content: string) =>
  (await server.gql(`mutation($c: String!) { createKick(input: { content: $c }) { id } }`, { c: content }, u[name]!.token)).data.createKick.id as string;

beforeAll(async () => {
  server = await TestServer.start({ mailer: new MailCatcher() });
});
afterAll(() => server.close());
beforeEach(async () => {
  await DatabaseCleaner.clean();
  for (const name of ["ada", "bob", "cyd", "mod"]) {
    const data = (await new AuthClient(server).register({ email: `${name}@kickombo.test`, username: name, display_name: name.toUpperCase(), password: PASSWORD })).body.data;
    u[name] = { id: data.user.id, token: data.access_token };
  }
  await prisma.user.update({ where: { id: u.mod!.id }, data: { role: "MODERATOR" } });
});

describe("reporting", () => {
  it("files a kick or person report once; checks the reason, details, target and that it isn't yourself", async () => {
    const bobs = await kick("bob", "Spam spam");
    const first = await report("ada", { kick_id: bobs, reason: "SPAM", details: " buy followers " });
    expect(first.status).toBe(201);
    const again = await report("ada", { kick_id: bobs, reason: "ABUSE" });
    expect(again.body.data.report.id).toBe(first.body.data.report.id); // reporting again changes nothing
    expect(await prisma.report.findFirstOrThrow()).toMatchObject({ reported_user_id: u.bob!.id, kick_id: bobs, details: "buy followers", status: "OPEN" });
    expect((await report("cyd", { user_id: u.bob!.id, reason: "HATE" })).status).toBe(201);

    expect((await report("ada", { kick_id: bobs, user_id: u.bob!.id, reason: "SPAM" })).body.details).toEqual([{ field: "kick_id", rule: "one_of" }]);
    expect((await report("ada", { user_id: u.bob!.id, reason: "RUDE", details: "x".repeat(501) })).body.details).toEqual([
      { field: "reason", rule: "allowed" }, { field: "details", rule: "max", max: 500 },
    ]);
    expect((await report("bob", { kick_id: bobs, reason: "SPAM" })).body.code).toBe("REPORT_SELF");
    expect((await report("ada", { user_id: u.ada!.id, reason: "SPAM" })).body.code).toBe("REPORT_SELF");
    expect((await report("ada", { kick_id: "00000000-0000-0000-0000-000000000000", reason: "SPAM" })).body.code).toBe("KICK_NOT_FOUND");
    expect((await http(null, "post", "/api/reports", { user_id: u.bob!.id, reason: "SPAM" })).status).toBe(401);
  });
});

describe("reviewing", () => {
  it("is for moderators only, oldest first", async () => {
    await report("ada", { user_id: u.bob!.id, reason: "SPAM" });
    await report("cyd", { user_id: u.bob!.id, reason: "ABUSE" });
    expect((await http("ada", "get", "/api/admin/moderation/reports")).body.code).toBe("AUTH_FORBIDDEN");
    const list = await http("mod", "get", "/api/admin/moderation/reports?status=OPEN");
    expect(list.body.data.items.map((r: { reason: string }) => r.reason)).toEqual(["SPAM", "ABUSE"]);
  });

  it("actioning a kick report removes the kick and closes every open report on it", async () => {
    const bobs = await kick("bob", "Nasty");
    const id = (await report("ada", { kick_id: bobs, reason: "ABUSE" })).body.data.report.id;
    await report("cyd", { kick_id: bobs, reason: "HATE" });
    await report("cyd", { user_id: u.bob!.id, reason: "HATE" }); // about bob himself: stays open

    expect((await http("mod", "post", `/api/admin/moderation/reports/${id}/action`)).body.data).toEqual({ closed: 2 });
    expect((await prisma.kick.findUniqueOrThrow({ where: { id: bobs } })).deleted_at).not.toBeNull();
    expect(await prisma.report.count({ where: { status: "OPEN" } })).toBe(1);
    expect((await prisma.report.findUniqueOrThrow({ where: { id } })).reviewed_by_id).toBe(u.mod!.id);
    expect((await http("mod", "post", `/api/admin/moderation/reports/${id}/dismiss`)).body.code).toBe("REPORT_CLOSED");
  });

  it("actioning a person report suspends them at once; lifting lets them sign in again", async () => {
    const id = (await report("ada", { user_id: u.bob!.id, reason: "ABUSE" })).body.data.report.id;
    await http("mod", "post", `/api/admin/moderation/reports/${id}/action`);

    expect((await server.gql(`{ unreadNotificationCount }`, {}, u.bob!.token)).errors?.[0]?.extensions.code).toBeDefined(); // old token refused
    const signIn = () => server.http().post("/api/auth/login").send({ email: "bob@kickombo.test", password: PASSWORD });
    expect((await signIn()).body.code).toBe("ACCOUNT_SUSPENDED");
    expect((await server.http().post("/api/auth/login").send({ email: "bob@kickombo.test", password: "wrong-Pass1" })).body.code).toBe("AUTH_INVALID_CREDENTIALS");

    expect((await http("mod", "delete", `/api/admin/moderation/users/${u.bob!.id}/suspension`)).status).toBe(200);
    expect((await signIn()).status).toBe(200);
  });

  it("dismissing closes the report and does nothing else", async () => {
    const bobs = await kick("bob", "Fine take");
    const id = (await report("ada", { kick_id: bobs, reason: "MISINFORMATION" })).body.data.report.id;
    expect((await http("mod", "post", `/api/admin/moderation/reports/${id}/dismiss`)).body.data).toEqual({ closed: 1 });
    expect((await prisma.kick.findUniqueOrThrow({ where: { id: bobs } })).deleted_at).toBeNull();
    expect((await http("mod", "post", "/api/admin/moderation/reports/00000000-0000-0000-0000-000000000000/action")).body.code).toBe("REPORT_NOT_FOUND");
  });
});
