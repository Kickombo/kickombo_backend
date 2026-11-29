import { afterAll, beforeAll, beforeEach, expect, it } from "vitest";
import prisma from "@/prisma/client";
import { FakeMatchDataProvider } from "@/modules/matches/infrastructure";
import { FixedSettings } from "@/shared/settings";
import { AuthClient } from "../../support/AuthClient";
import { DatabaseCleaner } from "../../support/DatabaseCleaner";
import { fixture } from "../../support/Fixtures";
import { MailCatcher } from "../../support/MailCatcher";
import { TestServer } from "../../support/TestServer";

let server: TestServer;
const provider = new FakeMatchDataProvider();
const users: Record<string, { id: string; token: string }> = {};

beforeAll(async () => {
  server = await TestServer.start({
    mailer: new MailCatcher(),
    matchProvider: { kind: "custom", provider },
    // A changed setting must change the points: correct wins are worth 5 here
    settings: new FixedSettings({ "predictions.points.correct_win": 5 }),
  });
});
afterAll(() => server.close());
beforeEach(async () => {
  await DatabaseCleaner.clean();
  for (const name of ["ada", "bob", "cyd", "dee", "eve"]) {
    const data = (await new AuthClient(server).register({ email: `${name}@kickombo.test`, username: name })).body.data;
    users[name] = { id: data.user.id, token: data.access_token };
  }
});

const stats = (name: string) =>
  prisma.user.findUniqueOrThrow({ where: { id: users[name].id }, select: { prediction_points: true, predictions_settled: true, predictions_correct: true, credibility_score: true } });

it("settles on its own when the match finishes: points, upset bonus, totals, credibility; never twice", async () => {
  provider.set(fixture("ARS", 5));
  await server.matches.sync.fixtures();
  const matchId = (await prisma.match.findUniqueOrThrow({ where: { external_id: "af:ARS" } })).id;

  // 4 pick a home win, 1 picks the away win (20 % of the vote: an upset if right)
  for (const name of ["ada", "bob", "cyd", "dee"]) {
    await server.gql(`mutation($m: ID!) { predict(match_id: $m, outcome: HOME_WIN) { id } }`, { m: matchId }, users[name].token);
  }
  await server.gql(`mutation($m: ID!) { predict(match_id: $m, outcome: AWAY_WIN) { id } }`, { m: matchId }, users.eve.token);

  const settledFor: string[] = [];
  const stop = server.events.subscribe("predictions.PredictionSettled", (e) => void settledFor.push(e.payload.user_id));
  provider.set(fixture("ARS", -100, { status: "COMPLETED", home_score: 0, away_score: 1 }));
  await server.matches.sync.live(); // the match finishes; settlement follows the MatchCompleted event
  stop();

  expect(await stats("eve")).toEqual({ prediction_points: 7, predictions_settled: 1, predictions_correct: 1, credibility_score: Math.round((100 * 3) / 6) }); // 5 + 2 upset
  expect(await stats("ada")).toEqual({ prediction_points: 0, predictions_settled: 1, predictions_correct: 0, credibility_score: Math.round((100 * 2) / 6) }); // -2, floored at 0
  expect(new Set(settledFor).size).toBe(5);
  const eve = await prisma.prediction.findFirstOrThrow({ where: { user_id: users.eve.id } });
  expect(eve).toMatchObject({ is_correct: true, points: 7 });

  // Settling again (another completion event, or an admin) changes nothing
  expect(await server.predictions.settle(matchId)).toBe(false);
  expect(await stats("eve")).toMatchObject({ prediction_points: 7, predictions_settled: 1 });
});

it("won't settle a match that isn't finished", async () => {
  provider.set(fixture("CHE", 60));
  await server.matches.sync.fixtures();
  const matchId = (await prisma.match.findUniqueOrThrow({ where: { external_id: "af:CHE" } })).id;
  expect(await server.predictions.settle(matchId)).toBe(false);
});
