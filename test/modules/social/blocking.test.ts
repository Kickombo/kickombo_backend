import { afterAll, beforeAll, beforeEach, describe, expect, it } from "vitest";
import prisma from "@/prisma/client";
import { AuthClient } from "../../support/AuthClient";
import { DatabaseCleaner } from "../../support/DatabaseCleaner";
import { MailCatcher } from "../../support/MailCatcher";
import { TestServer } from "../../support/TestServer";

let server: TestServer;
const u: Record<string, { id: string; token: string }> = {};
const as = (name: string, query: string, variables: Record<string, unknown> = {}) => server.gql(query, variables, u[name]!.token);
const act = (name: string, action: string, target: string) => as(name, `mutation($id: ID!) { ${action}(user_id: $id) }`, { id: u[target]!.id });
const counts = async (name: string) =>
  prisma.user.findUniqueOrThrow({ where: { id: u[name]!.id }, select: { followers_count: true, following_count: true } });
const profile = async (viewer: string, username: string) =>
  (await as(viewer, `query($u: String!) { profile(username: $u) { blocked_by_viewer muted_by_viewer followed_by_viewer } }`, { u: username })).data.profile;
const notifications = async (name: string) =>
  (await as(name, `{ notifications { items { type actor { username } } } }`)).data.notifications.items.map((n: { type: string; actor: { username: string } }) => `${n.type}:${n.actor.username}`);
const feed = async (name: string) =>
  (await as(name, `{ feed(kind: FOLLOWING) { items { kick { content } } } }`)).data.feed.items.map((i: { kick: { content: string } }) => i.kick.content);

beforeAll(async () => {
  server = await TestServer.start({ mailer: new MailCatcher() });
});
afterAll(() => server.close());
beforeEach(async () => {
  await DatabaseCleaner.clean();
  for (const name of ["ada", "bob", "cyd"]) {
    const data = (await new AuthClient(server).register({ email: `${name}@kickombo.test`, username: name, display_name: name.toUpperCase() })).body.data;
    u[name] = { id: data.user.id, token: data.access_token };
  }
});

describe("blocking", () => {
  it("ends follows both ways with counts kept right, clears notifications between them, and can't be followed through", async () => {
    await act("ada", "follow", "bob");
    await act("bob", "follow", "ada");
    await act("cyd", "follow", "ada");
    expect(await notifications("ada")).toEqual(["FOLLOW:cyd", "FOLLOW:bob"]);

    expect((await act("ada", "block", "bob")).data.block).toBe(true);
    await act("ada", "block", "bob"); // repeating changes nothing
    expect(await counts("ada")).toEqual({ followers_count: 1, following_count: 0 });
    expect(await counts("bob")).toEqual({ followers_count: 0, following_count: 0 });
    expect(await notifications("ada")).toEqual(["FOLLOW:cyd"]);
    expect(await notifications("bob")).toEqual([]);

    expect((await act("bob", "follow", "ada")).errors?.[0]?.extensions.code).toBe("USER_NOT_FOUND");
    expect(await profile("bob", "ada")).toBeNull(); // the blocked person sees no profile
    expect(await profile("ada", "bob")).toEqual({ blocked_by_viewer: true, muted_by_viewer: false, followed_by_viewer: false }); // S8
  });

  it("unblocks without bringing follows back", async () => {
    await act("ada", "follow", "bob");
    await act("ada", "block", "bob");
    await act("ada", "unblock", "bob");
    expect(await profile("ada", "bob")).toEqual({ blocked_by_viewer: false, muted_by_viewer: false, followed_by_viewer: false });
    expect((await act("ada", "follow", "bob")).data.follow).toBe(true);
  });

  it("refuses yourself and people who don't exist", async () => {
    expect((await act("ada", "block", "ada")).errors?.[0]?.extensions.code).toBe("SOCIAL_CANNOT_BLOCK_SELF");
    expect((await act("ada", "mute", "ada")).errors?.[0]?.extensions.code).toBe("SOCIAL_CANNOT_MUTE_SELF");
    const ghost = await as("ada", `mutation { block(user_id: "00000000-0000-0000-0000-000000000000") }`);
    expect(ghost.errors?.[0]?.extensions.code).toBe("USER_NOT_FOUND");
    expect((await server.gql(`mutation($id: ID!) { mute(user_id: $id) }`, { id: u.bob!.id })).errors?.[0]?.extensions.code).toBe("AUTH_TOKEN_MISSING");
  });
});

describe("muting", () => {
  it("hides their kicks and notifications from you while you keep following; unmute brings kicks back", async () => {
    await act("ada", "follow", "bob");
    await act("bob", "follow", "ada");
    await as("bob", `mutation { createKick(input: { content: "Bob's take" }) { id } }`);
    expect(await feed("ada")).toEqual(["Bob's take"]);

    await act("ada", "mute", "bob");
    expect(await profile("ada", "bob")).toEqual({ blocked_by_viewer: false, muted_by_viewer: true, followed_by_viewer: true });
    expect(await feed("ada")).toEqual([]);
    expect(await notifications("ada")).toEqual([]); // bob's follow is gone
    await as("bob", `mutation { createKick(input: { content: "@ada hello" }) { id } }`);
    expect(await notifications("ada")).toEqual([]);
    expect(await notifications("bob")).toEqual(["FOLLOW:ada"]); // bob isn't affected or told

    await act("ada", "unmute", "bob");
    expect(await feed("ada")).toEqual(["@ada hello", "Bob's take"]);
  });
});
