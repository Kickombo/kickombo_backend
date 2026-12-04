import { afterAll, beforeAll, expect, it } from "vitest";
import prisma from "@/prisma/client";
import { ApiFootballClient, ApiFootballProvider } from "@/modules/matches/infrastructure/apiFootball";
import { DatabaseCleaner } from "../../support/DatabaseCleaner";
import { FakeApiFootball } from "../../support/FakeApiFootball";
import { MailCatcher } from "../../support/MailCatcher";
import { TestServer } from "../../support/TestServer";

let server: TestServer;
const api = new FakeApiFootball();

beforeAll(async () => {
  api.routes = { "/fixtures?live": "live", "/fixtures?ids": "ids-1002" };
  const provider = new ApiFootballProvider(new ApiFootballClient("k", "https://v3.football.api-sports.io", api.fetch));
  server = await TestServer.start({ mailer: new MailCatcher(), matchProvider: { kind: "custom", provider } });
  await DatabaseCleaner.clean();
});
afterAll(() => server.close());

it("an API-Football live match flows through the sync into the Match Hub data, then finishes", async () => {
  // The sync only polls live data when a match is in play; put this one in play
  const sport = await prisma.sport.create({ data: { slug: "football", name: "Football" } });
  const comp = await prisma.competition.create({ data: { sport_id: sport.id, name: "Premier League", external_id: "39" } });
  const [home, away] = await Promise.all([
    prisma.team.create({ data: { sport_id: sport.id, name: "Tottenham", external_id: "af:team:47" } }),
    prisma.team.create({ data: { sport_id: sport.id, name: "Manchester United", external_id: "af:team:33" } }),
  ]);
  await prisma.match.create({ data: { external_id: "af:1002", competition_id: comp.id, home_team_id: home.id, away_team_id: away.id, status: "LIVE", start_time: new Date(Date.now() - 70 * 60_000) } });

  expect(await server.matches.sync.live()).toMatchObject({ fetched: 1, changed: 1, new_events: 6 });
  const id = (await prisma.match.findUniqueOrThrow({ where: { external_id: "af:1002" } })).id;
  const hub = (await server.gql(`query($id: ID!) { match(id: $id) { status minute home_score away_score events { minute type player_name } } }`, { id })).data.match;
  expect(hub).toMatchObject({ status: "LIVE", minute: 67, home_score: 2, away_score: 1 });
  expect(hub.events).toHaveLength(6);

  // Full time: the live list no longer has it, so the sync fetches it by id
  delete api.routes["/fixtures?live"];
  expect(await server.matches.sync.live()).toMatchObject({ fetched: 1, changed: 1, new_events: 1 });
  const done = (await server.gql(`query($id: ID!) { match(id: $id) { status minute home_score events { minute } } }`, { id })).data.match;
  expect(done).toMatchObject({ status: "COMPLETED", minute: null, home_score: 3 });
  expect(done.events).toHaveLength(7);
});
