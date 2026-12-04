import { afterAll, beforeAll, beforeEach, describe, expect, it } from "vitest";
import prisma from "@/prisma/client";
import { RecordViews } from "@/modules/views/application";
import { PostgresCounterStore, SettingsThrottle } from "@/shared/ratelimit";
import { FixedSettings } from "@/shared/settings";
import { AuthClient } from "../../support/AuthClient";
import { DatabaseCleaner } from "../../support/DatabaseCleaner";
import { MailCatcher } from "../../support/MailCatcher";
import { TestServer } from "../../support/TestServer";

let server: TestServer;
const u: Record<string, { id: string; token: string }> = {};
const settings = new FixedSettings({ "rate_limits.views.max": 2 });

const record = (name: string, ids: string[]) => server.gql(`mutation($k: [ID!]!) { recordViews(kick_ids: $k) }`, { k: ids }, u[name]!.token);
const kick = async (name: string, content = "take") =>
  (await server.gql(`mutation($c: String!) { createKick(input: { content: $c }) { id } }`, { c: content }, u[name]!.token)).data.createKick.id as string;
const viewCount = async (id: string) => (await server.gql(`query($id: ID!) { kick(id: $id) { view_count } }`, { id })).data.kick.view_count;

beforeAll(async () => {
  server = await TestServer.start({ mailer: new MailCatcher(), settings, throttle: new SettingsThrottle(new PostgresCounterStore(prisma), settings) });
});
afterAll(() => server.close());
beforeEach(async () => {
  await DatabaseCleaner.clean();
  for (const name of ["ada", "bob", "cyd"]) {
    const data = (await new AuthClient(server).register({ email: `${name}@kickombo.test`, username: name })).body.data;
    u[name] = { id: data.user.id, token: data.access_token };
  }
});

describe("view counts", () => {
  it("counts each person once a day, never the author, never deleted kicks", async () => {
    const mine = await kick("ada");
    const gone = await kick("ada", "deleted");
    await server.gql(`mutation($id: ID!) { deleteKick(id: $id) }`, { id: gone }, u.ada!.token);

    expect((await record("bob", [mine, mine, gone, "not-an-id"])).data.recordViews).toBe(1);
    expect((await record("cyd", [mine])).data.recordViews).toBe(1);
    expect((await record("ada", [mine])).data.recordViews).toBe(0); // the author
    expect(await viewCount(mine)).toBe(2);
    expect((await prisma.kick.findUniqueOrThrow({ where: { id: gone } })).view_count).toBe(0);
  });

  it("limits batches per person and their size; needs a signed-in person", async () => {
    const mine = await kick("ada");
    await record("bob", [mine]);
    expect((await record("bob", [mine])).data.recordViews).toBe(0); // same day: no new view
    expect((await record("bob", [mine])).errors?.[0]?.extensions.code).toBe("RATE_LIMITED");
    expect((await record("cyd", Array(51).fill(mine))).errors?.[0]?.extensions.details).toEqual([{ field: "kick_ids", rule: "max", max: 50 }]);
    expect((await server.gql(`mutation { recordViews(kick_ids: []) }`)).errors?.[0]?.extensions.code).toBe("AUTH_TOKEN_MISSING");
    expect(await viewCount(mine)).toBe(1);
  });

  it("counts again the next Lagos day, and clears old daily rows but keeps the total", async () => {
    expect(RecordViews.day(new Date("2026-11-29T23:30:00Z"), "Africa/Lagos")).toBe("2026-11-30"); // 00:30 in Lagos
    const mine = await kick("ada");
    await prisma.kickView.create({ data: { kick_id: mine, viewer_id: u.bob!.id, day: new Date("2026-01-01") } });
    await prisma.kick.update({ where: { id: mine }, data: { view_count: 1 } });

    expect((await record("bob", [mine])).data.recordViews).toBe(1); // a new day
    const views = await import("@/modules/views/infrastructure");
    await new views.PrismaViewRepository(prisma).clearBefore("2026-06-01");
    expect(await prisma.kickView.count()).toBe(1);
    expect(await viewCount(mine)).toBe(2);
  });
});
