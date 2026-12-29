import { afterAll, beforeAll, beforeEach, describe, expect, it } from "vitest";
import prisma from "@/prisma/client";
import { FakeMatchDataProvider } from "@/modules/matches/infrastructure";
import { PrismaNotificationRepository } from "@/modules/notifications/infrastructure";
import { AuthClient } from "../../support/AuthClient";
import { DatabaseCleaner } from "../../support/DatabaseCleaner";
import { fixture } from "../../support/Fixtures";
import { MailCatcher } from "../../support/MailCatcher";
import { TestServer } from "../../support/TestServer";

let server: TestServer;
const provider = new FakeMatchDataProvider();
const u: Record<string, { id: string; token: string }> = {};

const as = (name: string, query: string, variables: Record<string, unknown> = {}) => server.gql(query, variables, u[name]!.token);
const kick = async (name: string, content: string, extra: Record<string, string> = {}) =>
  (await as(name, `mutation($i: CreateKickInput!) { createKick(input: $i) { id } }`, { i: { content, ...extra } })).data.createKick.id as string;
const list = async (name: string, filter = "ALL") =>
  (await as(name, `query($f: NotificationFilter) { notifications(filter: $f) { items { type reaction read actor { username } kick { content } } } }`, { f: filter }))
    .data.notifications.items as { type: string; reaction: string | null; read: boolean; actor: { username: string } | null; kick: { content: string } | null }[];
const count = async (name: string) => (await as(name, `{ unreadNotificationCount }`)).data.unreadNotificationCount as number;

beforeAll(async () => {
  server = await TestServer.start({ mailer: new MailCatcher(), matchProvider: { kind: "custom", provider } });
});
afterAll(() => server.close());
beforeEach(async () => {
  await DatabaseCleaner.clean();
  for (const name of ["ada", "bob", "cyd"]) {
    const data = (await new AuthClient(server).register({ email: `${name}@kickombo.test`, username: name, display_name: name.toUpperCase() })).body.data;
    u[name] = { id: data.user.id, token: data.access_token };
  }
});

describe("creating", () => {
  it("tells the right person about each action, newest first, never about their own", async () => {
    const mine = await kick("ada", "Enyimba by two");
    await as("bob", `mutation($id: ID!) { follow(user_id: $id) }`, { id: u.ada!.id });
    await kick("bob", "No chance", { reply_to_id: mine });
    await kick("bob", "Read this", { quoted_kick_id: mine });
    await as("bob", `mutation($k: ID!) { rekick(kick_id: $k) { id } }`, { k: mine });
    await as("cyd", `mutation($k: ID!) { react(kick_id: $k, type: DISAGREE) { id } }`, { k: mine });
    await kick("cyd", "Ask @ada about it");
    provider.set(fixture("ARS", 5));
    await server.matches.sync.fixtures();
    const match = await prisma.match.findUniqueOrThrow({ where: { external_id: "af:ARS" } });
    await server.events.publish("predictions.PredictionSettled", { match_id: match.id, user_id: u.ada!.id });
    await kick("ada", "Replying to myself", { reply_to_id: mine }); // nothing for ada

    expect((await list("ada")).map((n) => [n.type, n.actor?.username ?? null, n.reaction, n.kick?.content ?? null])).toEqual([
      ["PREDICTION_SETTLED", null, null, null], // its match and the result come with it (below)
      ["MENTION", "cyd", null, "Ask @ada about it"],
      ["REACTION", "cyd", "DISAGREE", "Enyimba by two"],
      ["REKICK", "bob", null, "Enyimba by two"],
      ["QUOTE", "bob", null, "Read this"],
      ["REPLY", "bob", null, "No chance"],
      ["FOLLOW", "bob", null, null],
    ]);
    expect(await list("bob")).toEqual([]);
    const settled = (await as("ada", `{ notifications(first: 1) { items { match { id home_team { short_code } } } } }`)).data.notifications.items[0];
    expect(settled.match.id).toBe(match.id);
  });

  it("doesn't notify twice for the same thing; nothing from blocked or muted people", async () => {
    const mine = await kick("ada", "Hot one");
    const like = () => as("bob", `mutation($k: ID!) { react(kick_id: $k, type: LIKE) { id } }`, { k: mine });
    await like();
    await as("bob", `mutation($k: ID!) { unreact(kick_id: $k) { id } }`, { k: mine });
    await like();
    await as("bob", `mutation($id: ID!) { follow(user_id: $id) }`, { id: u.ada!.id });
    await as("bob", `mutation($id: ID!) { unfollow(user_id: $id) }`, { id: u.ada!.id });
    await as("bob", `mutation($id: ID!) { follow(user_id: $id) }`, { id: u.ada!.id });
    expect((await list("ada")).map((n) => n.type)).toEqual(["FOLLOW", "REACTION"]);

    await prisma.mute.create({ data: { muter_id: u.ada!.id, muted_id: u.cyd!.id } });
    await prisma.block.create({ data: { blocker_id: u.bob!.id, blocked_id: u.ada!.id } }); // bob blocked ada
    await kick("cyd", "@ada hello");
    await kick("bob", "@ada hello");
    expect(await list("ada")).toHaveLength(2);
  });

  it("drops notifications about a kick when it's deleted", async () => {
    const mine = await kick("ada", "Thread");
    const reply = await kick("bob", "Reply", { reply_to_id: mine });
    expect(await list("ada")).toHaveLength(1);
    await as("bob", `mutation($id: ID!) { deleteKick(id: $id) }`, { id: reply });
    expect(await list("ada")).toEqual([]);
  });

  it("stores one notification per event, whichever process gets there first", async () => {
    const repository = new PrismaNotificationRepository(prisma);
    const n = { recipient_id: u.ada!.id, actor_id: u.bob!.id, type: "FOLLOW" as const, kick_id: null, match_id: null, reaction: null, event_id: "e1" };
    const [first, second] = await Promise.all([repository.record(n), repository.record(n)]);
    expect(first!.id).toBe(second!.id); // both processes push the same row to their own connections
    expect(await prisma.notification.count()).toBe(1);
  });
});

describe("reading", () => {
  it("filters mentions, counts unread, and reading clears the count", async () => {
    const mine = await kick("ada", "Take");
    await kick("bob", "Reply", { reply_to_id: mine });
    await kick("cyd", "@ada look");
    await as("bob", `mutation($id: ID!) { follow(user_id: $id) }`, { id: u.ada!.id });

    expect((await list("ada", "MENTIONS")).map((n) => n.type)).toEqual(["MENTION", "REPLY"]);
    expect(await count("ada")).toBe(3);
    expect((await as("ada", `mutation { markNotificationsRead }`)).data.markNotificationsRead).toBe(3);
    expect(await count("ada")).toBe(0);
    expect((await list("ada")).every((n) => n.read)).toBe(true);
    expect((await server.gql(`{ unreadNotificationCount }`)).errors?.[0]?.extensions.code).toBe("AUTH_TOKEN_MISSING");
  });
});
