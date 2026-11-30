import { afterAll, beforeAll, beforeEach, describe, expect, it } from "vitest";
import prisma from "@/prisma/client";
import { AuthClient } from "../../support/AuthClient";
import { DatabaseCleaner } from "../../support/DatabaseCleaner";
import { MailCatcher } from "../../support/MailCatcher";
import { SocialGraph } from "../../support/SocialGraph";
import { TestServer } from "../../support/TestServer";

let server: TestServer;
const users: Record<string, { id: string; token: string }> = {};
const codeOf = (r: Awaited<ReturnType<TestServer["gql"]>>) => r.errors?.[0]?.extensions.code;

beforeAll(async () => {
  server = await TestServer.start({ mailer: new MailCatcher() });
});
afterAll(() => server.close());
beforeEach(async () => {
  await DatabaseCleaner.clean();
  for (const name of ["ada", "bob", "cyd", "dee"]) {
    const data = (await new AuthClient(server).register({ email: `${name}@kickombo.test`, username: name })).body.data;
    users[name] = { id: data.user.id, token: data.access_token };
  }
});

describe("prediction kicks", () => {
  it("posting a pick as a kick: one kick per prediction, showing the pick and match; withdrawing removes it", async () => {
    const match = await SocialGraph.match();
    const predict = (outcome: string) =>
      server.gql(`mutation($m: ID!) { predict(match_id: $m, outcome: ${outcome}, confidence: 0.7, share: true, content: "Home banker") { kick_id } }`, { m: match.id }, users.ada.token);
    const kickId = (await predict("HOME_WIN")).data.predict.kick_id;
    expect((await predict("DRAW")).data.predict.kick_id).toBe(kickId); // changed pick, same kick

    const kick = (await server.gql(`query($k: ID!) { kick(id: $k) { type content match_id prediction { outcome confidence match { id status } } } }`, { k: kickId })).data.kick;
    expect(kick).toEqual({ type: "PREDICTION", content: "Home banker", match_id: match.id, prediction: { outcome: "DRAW", confidence: 0.7, match: { id: match.id, status: "UPCOMING" } } });

    await server.gql(`mutation($m: ID!) { withdrawPrediction(match_id: $m) }`, { m: match.id }, users.ada.token);
    const after = (await server.gql(`query($k: ID!) { kick(id: $k) { deleted prediction { outcome } } }`, { k: kickId })).data.kick;
    expect(after).toEqual({ deleted: true, prediction: null });
  });

  it("a pick can be shared without any text of its own", async () => {
    const match = await SocialGraph.match();
    const r = await server.gql(`mutation($m: ID!) { predict(match_id: $m, outcome: DRAW, share: true) { kick_id } }`, { m: match.id }, users.cyd.token);
    expect(r.errors).toBeUndefined();
    const kick = (await server.gql(`query($k: ID!) { kick(id: $k) { type content prediction { outcome } } }`, { k: r.data.predict.kick_id })).data.kick;
    expect(kick).toEqual({ type: "PREDICTION", content: "", prediction: { outcome: "DRAW" } });
  });

  it("a person's predictions, newest first, with their matches", async () => {
    const [m1, m2] = [await SocialGraph.match(), await SocialGraph.match()];
    await server.gql(`mutation($m: ID!) { predict(match_id: $m, outcome: HOME_WIN) { id } }`, { m: m1.id }, users.bob.token);
    await server.gql(`mutation($m: ID!) { predict(match_id: $m, outcome: AWAY_WIN) { id } }`, { m: m2.id }, users.bob.token);
    const page = (await server.gql(`query($u: ID!) { userPredictions(user_id: $u, first: 1) { items { outcome match { id } } next_cursor } }`, { u: users.bob.id })).data.userPredictions;
    expect(page.items).toEqual([{ outcome: "AWAY_WIN", match: { id: m2.id } }]);
    const next = (await server.gql(`query($u: ID!, $a: String) { userPredictions(user_id: $u, after: $a) { items { outcome } next_cursor } }`, { u: users.bob.id, a: page.next_cursor })).data.userPredictions;
    expect(next).toEqual({ items: [{ outcome: "HOME_WIN" }], next_cursor: null });
  });
});

describe("leaderboard", () => {
  // Settled predictions written directly: points and when they were settled
  const settled = async (name: string, points: number, daysAgo: number) => {
    const match = await SocialGraph.match();
    await prisma.prediction.create({ data: {
      user_id: users[name].id, match_id: match.id, outcome: "HOME_WIN", is_correct: points > 0, points,
      settled_at: new Date(Date.now() - daysAgo * 86_400_000),
    } });
  };
  const season = async (name: string, points: number, settledCount: number, verified = true) =>
    prisma.user.update({ where: { id: users[name].id }, data: { prediction_points: points, predictions_settled: settledCount, predictions_correct: settledCount, email_verified: verified } });
  const board = (period: string, first?: number, after?: string, token?: string) =>
    server.gql(`query($f: Int, $a: String) { leaderboard(period: ${period}, first: $f, after: $a) { items { rank points user { username } } next_cursor } }`, { f: first, a: after }, token);
  const names = (r: Awaited<ReturnType<typeof board>>) => r.data.leaderboard.items.map((i: { rank: number; user: { username: string }; points: number }) => `${i.rank} ${i.user.username} ${i.points}`);

  it("season: confirmed emails only, best first, ties share a rank, paged", async () => {
    await season("ada", 9, 3);
    await season("bob", 12, 4);
    await season("cyd", 9, 3);
    await season("dee", 50, 9, false); // unconfirmed email: not ranked
    const all = names(await board("SEASON"));
    // Tied players share rank 2; their order between them is stable but not alphabetical
    expect(all[0]).toBe("1 bob 12");
    expect(all.slice(1).sort()).toEqual(["2 ada 9", "2 cyd 9"]);

    const first = (await board("SEASON", 2)).data.leaderboard;
    expect(first.items).toHaveLength(2);
    const rest = names(await board("SEASON", 2, first.next_cursor));
    expect([...names({ data: { leaderboard: first } } as never), ...rest]).toEqual(all); // pages join up exactly
  });

  it("this week counts only predictions settled since Monday (Lagos time)", async () => {
    for (const name of ["ada", "bob", "cyd"]) await season(name, 0, 0);
    await settled("ada", 4, 0);
    await settled("bob", 3, 0);
    await settled("bob", 7, 30); // last month: season only
    await settled("cyd", -2, 0); // a bad week counts as 0, not below
    expect(names(await board("WEEK"))).toEqual(["1 ada 4", "2 bob 3", "3 cyd 0"]);
  });

  it("my rank: mine when ranked, null when not, and needs signing in", async () => {
    await season("ada", 9, 3);
    await season("bob", 12, 4);
    const mine = (who: string) => server.gql(`{ myRank(period: SEASON) { rank points } }`, {}, users[who].token);
    expect((await mine("ada")).data.myRank).toEqual({ rank: 2, points: 9 });
    expect((await mine("cyd")).data.myRank).toBeNull();
    expect(codeOf(await server.gql(`{ myRank(period: SEASON) { rank } }`))).toBe("AUTH_TOKEN_MISSING");
  });

  it("my season rank matches the leaderboard, ties included (worked out without ranking everyone)", async () => {
    await season("ada", 9, 3);
    await season("bob", 12, 4);
    await season("cyd", 9, 2);
    const mine = async (who: string) => (await server.gql(`{ myRank(period: SEASON) { rank points } }`, {}, users[who].token)).data.myRank;
    expect(await mine("bob")).toEqual({ rank: 1, points: 12 });
    expect(await mine("ada")).toEqual({ rank: 2, points: 9 });
    expect(await mine("cyd")).toEqual({ rank: 2, points: 9 }); // shares 2nd, as on the board
  });
});
