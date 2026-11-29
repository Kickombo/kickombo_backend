import { afterAll, beforeAll, beforeEach, describe, expect, it } from "vitest";
import prisma from "@/prisma/client";
import { AuthClient } from "../../support/AuthClient";
import { DatabaseCleaner } from "../../support/DatabaseCleaner";
import { MailCatcher } from "../../support/MailCatcher";
import { SocialGraph } from "../../support/SocialGraph";
import { TestServer } from "../../support/TestServer";

let server: TestServer;
let auth: AuthClient;
const people: Record<string, { id: string; token: string }> = {};

const follow = (who: string, whom: string, op = "follow") =>
  server.gql(`mutation($id: ID!) { ${op}(user_id: $id) }`, { id: people[whom].id }, people[who].token);
const counts = async (name: string) =>
  prisma.user.findUniqueOrThrow({ where: { id: people[name].id }, select: { followers_count: true, following_count: true } });
const list = (dir: "followers" | "following", whose: string, first?: number, after?: string, as?: string) =>
  server.gql(`query($id: ID!, $first: Int, $after: String) { ${dir}(user_id: $id, first: $first, after: $after) {
    items { user { username } followed_by_viewer } next_cursor } }`, { id: people[whose].id, first, after }, as && people[as].token);
const codeOf = (r: Awaited<ReturnType<TestServer["gql"]>>) => r.errors?.[0]?.extensions.code;

beforeAll(async () => {
  server = await TestServer.start({ mailer: new MailCatcher() });
  auth = new AuthClient(server);
});
afterAll(() => server.close());
beforeEach(async () => {
  await DatabaseCleaner.clean();
  for (const name of ["ada", "bob", "cyd", "dee", "eve"]) {
    const data = (await auth.register({ email: `${name}@kickombo.test`, username: name })).body.data;
    people[name] = { id: data.user.id, token: data.access_token };
  }
});

describe("follow", () => {
  it("follows, repeats safely, unfollows, and keeps both counts right", async () => {
    expect((await follow("ada", "bob")).data.follow).toBe(true);
    await follow("ada", "bob");
    expect(await counts("ada")).toEqual({ followers_count: 0, following_count: 1 });
    expect(await counts("bob")).toEqual({ followers_count: 1, following_count: 0 });

    await follow("ada", "bob", "unfollow");
    await follow("ada", "bob", "unfollow");
    expect(await counts("bob")).toEqual({ followers_count: 0, following_count: 0 });
  });

  it("stays right under many taps at once", async () => {
    await Promise.all(Array.from({ length: 6 }, () => follow("ada", "bob")));
    expect(await counts("bob")).toMatchObject({ followers_count: 1 });
  });

  it("refuses yourself, unknown people and blocked pairs (which look unknown)", async () => {
    expect(codeOf(await follow("ada", "ada"))).toBe("SOCIAL_CANNOT_FOLLOW_SELF");
    expect(codeOf(await server.gql(`mutation { follow(user_id: "00000000-0000-0000-0000-000000000000") }`, {}, people.ada.token))).toBe("USER_NOT_FOUND");
    await prisma.block.create({ data: { blocker_id: people.bob.id, blocked_id: people.ada.id } });
    expect(codeOf(await follow("ada", "bob"))).toBe("USER_NOT_FOUND");
    expect(codeOf(await follow("bob", "ada"))).toBe("USER_NOT_FOUND");
    expect(codeOf(await server.gql(`mutation($id: ID!) { follow(user_id: $id) }`, { id: people.bob.id }))).toBe("AUTH_TOKEN_MISSING");
  });

  it("announces a new follow once", async () => {
    const seen: string[] = [];
    const stop = server.events.subscribe("social.UserFollowed", (e) => void seen.push(e.payload.followed_id));
    await follow("ada", "bob");
    await follow("ada", "bob");
    stop();
    expect(seen).toEqual([people.bob.id]);
  });
});

describe("lists", () => {
  it("pages followers newest first without gaps or repeats, and marks who the viewer follows", async () => {
    for (const name of ["bob", "cyd", "dee", "eve"]) await follow(name, "ada");
    await follow("bob", "dee");

    const seen: string[] = [];
    let after: string | undefined;
    do {
      const page = (await list("followers", "ada", 3, after, "bob")).data.followers;
      seen.push(...page.items.map((i: { user: { username: string } }) => i.user.username));
      after = page.next_cursor ?? undefined;
    } while (after);
    expect(seen).toEqual(["eve", "dee", "cyd", "bob"]);

    const viewed = (await list("followers", "ada", 10, undefined, "bob")).data.followers.items;
    expect(viewed.find((i: { user: { username: string } }) => i.user.username === "dee").followed_by_viewer).toBe(true);
    expect((await list("followers", "ada")).data.followers.items[0].followed_by_viewer).toBeNull();
    expect((await list("following", "bob")).data.following.items.map((i: { user: { username: string } }) => i.user.username)).toEqual(["dee", "ada"]);
  });

  it("counts equal a full recount after follows and unfollows", async () => {
    await Promise.all([follow("ada", "bob"), follow("cyd", "bob"), follow("bob", "ada"), follow("dee", "eve")]);
    await follow("cyd", "bob", "unfollow");
    const before = await SocialGraph.counters();
    await SocialGraph.recount();
    expect(before).toEqual(await SocialGraph.counters());
  });
});
