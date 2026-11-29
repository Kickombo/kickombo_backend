import { afterAll, beforeAll, beforeEach, describe, expect, it } from "vitest";
import prisma from "@/prisma/client";
import { AuthClient } from "../../support/AuthClient";
import { DatabaseCleaner } from "../../support/DatabaseCleaner";
import { MailCatcher } from "../../support/MailCatcher";
import { SocialGraph } from "../../support/SocialGraph";
import { TestServer } from "../../support/TestServer";

let server: TestServer;
const tokens: Record<string, string> = {};
let matchId: string;

const predict = (who: string, outcome: string, extra = "", id = matchId) =>
  server.gql(`mutation($m: ID!) { predict(match_id: $m, outcome: ${outcome}${extra}) { outcome confidence } }`, { m: id }, tokens[who]);
const withdraw = (who: string) => server.gql(`mutation($m: ID!) { withdrawPrediction(match_id: $m) }`, { m: matchId }, tokens[who]);
const hub = async (who?: string) =>
  (await server.gql(`query($m: ID!) { match(id: $m) { split { home_win draw away_win total } my_prediction { outcome } } }`, { m: matchId }, who && tokens[who])).data.match;
const codeOf = (r: Awaited<ReturnType<TestServer["gql"]>>) => r.errors?.[0]?.extensions.code;

beforeAll(async () => {
  server = await TestServer.start({ mailer: new MailCatcher() });
});
afterAll(() => server.close());
beforeEach(async () => {
  await DatabaseCleaner.clean();
  for (const name of ["ada", "bob", "cyd"]) {
    tokens[name] = (await new AuthClient(server).register({ email: `${name}@kickombo.test`, username: name })).body.data.access_token;
  }
  matchId = (await SocialGraph.match()).id; // kicks off tomorrow
});

describe("predicting", () => {
  it("make, change and withdraw before kick-off; the fans' split follows", async () => {
    expect((await predict("ada", "HOME_WIN", ", confidence: 0.7")).data.predict).toEqual({ outcome: "HOME_WIN", confidence: 0.7 });
    await predict("bob", "DRAW");
    expect(await hub("ada")).toEqual({ split: { home_win: 1, draw: 1, away_win: 0, total: 2 }, my_prediction: { outcome: "HOME_WIN" } });

    await predict("ada", "AWAY_WIN");
    expect((await hub()).split).toEqual({ home_win: 0, draw: 1, away_win: 1, total: 2 });
    expect((await hub()).my_prediction).toBeNull(); // signed out

    expect((await withdraw("ada")).data.withdrawPrediction).toBe(true);
    await withdraw("ada"); // again: nothing changes
    expect((await hub("ada"))).toEqual({ split: { home_win: 0, draw: 1, away_win: 0, total: 1 }, my_prediction: null });
  });

  it("one prediction each, even with many taps at once", async () => {
    await Promise.all(["HOME_WIN", "DRAW", "HOME_WIN", "AWAY_WIN"].map((o) => predict("cyd", o)));
    expect((await hub()).split.total).toBe(1);
    expect(await prisma.prediction.count()).toBe(1);
  });

  it("locked from kick-off, and while live, whatever the app shows", async () => {
    await prisma.match.update({ where: { id: matchId }, data: { start_time: new Date(Date.now() - 1000) } });
    expect(codeOf(await predict("ada", "HOME_WIN"))).toBe("PREDICTION_LOCKED");
    await prisma.match.update({ where: { id: matchId }, data: { start_time: new Date(Date.now() + 3_600_000), status: "LIVE" } });
    expect(codeOf(await predict("ada", "HOME_WIN"))).toBe("PREDICTION_LOCKED");
    expect(codeOf(await withdraw("ada"))).toBe("PREDICTION_LOCKED");
  });

  it("rejects an unknown match, a bad confidence, and signed-out callers", async () => {
    expect(codeOf(await predict("ada", "DRAW", "", "00000000-0000-0000-0000-000000000000"))).toBe("MATCH_NOT_FOUND");
    expect(codeOf(await predict("ada", "DRAW", ", confidence: 1.5"))).toBe("VALIDATION_FAILED");
    expect(codeOf(await server.gql(`mutation($m: ID!) { predict(match_id: $m, outcome: DRAW) { id } }`, { m: matchId }))).toBe("AUTH_TOKEN_MISSING");
  });
});
