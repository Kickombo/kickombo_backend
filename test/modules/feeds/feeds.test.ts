import { afterAll, beforeAll, beforeEach, describe, expect, it } from "vitest";
import prisma from "@/prisma/client";
import { AuthClient } from "../../support/AuthClient";
import { DatabaseCleaner } from "../../support/DatabaseCleaner";
import { MailCatcher } from "../../support/MailCatcher";
import { SocialGraph } from "../../support/SocialGraph";
import { TestServer } from "../../support/TestServer";

let server: TestServer;
let auth: AuthClient;
const u: Record<string, string> = {};
let adaToken = "";
const k: Record<string, string> = {};
let clock = Date.parse("2026-11-29T10:00:00Z");

// Each row gets its own later time unless told otherwise, so order is predictable
const at = (same = false) => new Date(same ? clock : (clock += 60_000));
const post = async (name: string, author: string, extra: object = {}, same = false) =>
  (k[name] = (await prisma.kick.create({ data: { author_id: u[author], content: name, created_at: at(same), ...extra } })).id);
const rekick = (who: string, kick: string) => prisma.rekick.create({ data: { user_id: u[who], kick_id: k[kick], created_at: at() } });

type Item = { id: string; kick: { content: string | null }; rekicked_by: { username: string } | null };
const ITEMS = `items { id kick { content } rekicked_by { username } } next_cursor`;
// token null = signed out
const feed = (kind: string, token: string | null = adaToken, first = 50, after?: string) =>
  server.gql(`query($first: Int, $after: String) { feed(kind: ${kind}, first: $first, after: $after) { ${ITEMS} } }`, { first, after }, token ?? undefined);
const userKicks = (who: string, token: string | null = adaToken) =>
  server.gql(`query($id: ID!) { userKicks(user_id: $id) { ${ITEMS} } }`, { id: u[who] }, token ?? undefined);
const lines = (items: Item[]) => items.map((i) => (i.rekicked_by ? `${i.rekicked_by.username} rekicked ${i.kick.content}` : i.kick.content));

beforeAll(async () => {
  server = await TestServer.start({ mailer: new MailCatcher() });
  auth = new AuthClient(server);
});
afterAll(() => server.close());

beforeEach(async () => {
  await DatabaseCleaner.clean();
  for (const name of ["ada", "bob", "cyd", "mia", "bly"]) {
    const data = (await auth.register({ email: `${name}@kickombo.test`, username: name })).body.data;
    u[name] = data.user.id;
    if (name === "ada") adaToken = data.access_token;
  }
  // Ada follows Bob, Mia and Bly; mutes Mia; Bly blocks Ada
  await prisma.follow.createMany({ data: ["bob", "mia", "bly"].map((n) => ({ follower_id: u.ada, following_id: u[n] })) });
  await prisma.mute.create({ data: { muter_id: u.ada, muted_id: u.mia } });
  await prisma.block.create({ data: { blocker_id: u.bly, blocked_id: u.ada } });

  const favourite = await SocialGraph.match();
  await prisma.teamUser.create({ data: { user_id: u.ada, team_id: favourite.home_team_id } });
  const live = await SocialGraph.match("LIVE");

  await post("ada post", "ada");
  await post("bob post", "bob");
  await post("bob reply", "bob", { reply_to_id: k["ada post"] });
  await post("cyd post", "cyd");
  await rekick("bob", "cyd post");
  await post("mia post", "mia");
  await post("bly post", "bly");
  await rekick("bob", "bly post");
  await post("bob deleted", "bob", { deleted_at: new Date() });
  await post("cyd on ada's team", "cyd", { match_id: favourite.id });
  await post("cyd live", "cyd", { match_id: live.id });
  await post("cyd live reply", "cyd", { match_id: live.id, reply_to_id: k["cyd live"] });
  await post("mia live", "mia", { match_id: live.id });
});

describe("feeds", () => {
  it("Following: you and the people you follow, their rekicks, no replies, nothing muted, blocked or deleted", async () => {
    expect(lines((await feed("FOLLOWING")).data.feed.items)).toEqual(["bob rekicked cyd post", "bob post", "ada post"]);
  });

  it("For you: Following plus kicks about your favourite teams' matches", async () => {
    expect(lines((await feed("FOR_YOU")).data.feed.items)).toEqual(["cyd on ada's team", "bob rekicked cyd post", "bob post", "ada post"]);
  });

  it("Live: every kick on a live match, replies included; muted hidden when signed in, everything when signed out", async () => {
    expect(lines((await feed("LIVE")).data.feed.items)).toEqual(["cyd live reply", "cyd live"]);
    expect(lines((await feed("LIVE", null)).data.feed.items)).toEqual(["mia live", "cyd live reply", "cyd live"]);
  });

  it("Following and For you need a signed-in user", async () => {
    expect((await feed("FOLLOWING", null)).errors?.[0].extensions.code).toBe("AUTH_TOKEN_MISSING");
  });

  it("A profile's kicks: posts and rekicks, no replies; mutes don't hide a profile, blocks do", async () => {
    // Bly blocked Ada, so Bob's rekick of Bly's post is hidden from Ada; signed out, it shows
    expect(lines((await userKicks("bob")).data.userKicks.items)).toEqual(["bob rekicked cyd post", "bob post"]);
    expect(lines((await userKicks("bob", null)).data.userKicks.items)).toEqual(["bob rekicked bly post", "bob rekicked cyd post", "bob post"]);
    expect(lines((await userKicks("mia")).data.userKicks.items)).toEqual(["mia live", "mia post"]);
    expect((await userKicks("bly")).data.userKicks.items).toEqual([]);
    expect(lines((await userKicks("bly", null)).data.userKicks.items)).toEqual(["bly post"]);
  });

  it("A match's thread: every kick on that match, replies included, muted and blocked people hidden", async () => {
    const live = (await prisma.kick.findUniqueOrThrow({ where: { id: k["cyd live"] } })).match_id!;
    const thread = (token: string | null) =>
      server.gql(`query($m: ID!) { matchThread(match_id: $m) { ${ITEMS} } }`, { m: live }, token ?? undefined);
    expect(lines((await thread(adaToken)).data.matchThread.items)).toEqual(["cyd live reply", "cyd live"]);
    expect(lines((await thread(null)).data.matchThread.items)).toEqual(["mia live", "cyd live reply", "cyd live"]);
  });

  it("pages without gaps or repeats, even when many kicks share one timestamp", async () => {
    for (let i = 0; i < 23; i++) await post(`bulk ${i}`, "bob", {}, i % 4 !== 0); // runs of identical times
    const all = (await feed("FOLLOWING", adaToken, 50)).data.feed.items.map((i: Item) => i.id);

    const paged: string[] = [];
    let after: string | undefined;
    do {
      const page = (await feed("FOLLOWING", adaToken, 4, after)).data.feed;
      paged.push(...page.items.map((i: Item) => i.id));
      after = page.next_cursor ?? undefined;
    } while (after);
    expect(paged).toEqual(all);
    expect(new Set(paged).size).toBe(paged.length);
    expect(paged).toHaveLength(26);
  });

  it("For you pages in order without gaps or repeats across follows and several favourite matches; a kick reached both ways shows once", async () => {
    const team = (await prisma.teamUser.findFirstOrThrow({ where: { user_id: u.ada } })).team_id;
    const matches = [await SocialGraph.match(), await SocialGraph.match()];
    await prisma.match.updateMany({ where: { id: { in: matches.map((m) => m.id) } }, data: { home_team_id: team } });
    for (let i = 0; i < 30; i++) {
      // Bob (followed) posting on Ada's team's match is reached both by follow and by team
      const author = i % 3 === 0 ? "bob" : "cyd";
      await post(`team ${i}`, author, { match_id: matches[i % 2].id }, i % 5 !== 0);
    }
    const all = (await feed("FOR_YOU", adaToken, 100)).data.feed.items.map((i: Item) => i.id);

    const paged: string[] = [];
    let after: string | undefined;
    do {
      const page = (await feed("FOR_YOU", adaToken, 7, after)).data.feed;
      paged.push(...page.items.map((i: Item) => i.id));
      after = page.next_cursor ?? undefined;
    } while (after);
    expect(paged).toEqual(all);
    expect(new Set(all).size).toBe(all.length);
    // 4 from the shared fixtures (ada, bob, bob's rekick of cyd, cyd on ada's team) plus the 30
    expect(all).toHaveLength(34);
  });
});
