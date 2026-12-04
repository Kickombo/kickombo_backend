import { afterAll, beforeAll, beforeEach, describe, expect, it } from "vitest";
import prisma from "@/prisma/client";
import { DatabaseCleaner } from "../../support/DatabaseCleaner";
import { MailCatcher } from "../../support/MailCatcher";
import { TestServer } from "../../support/TestServer";

let server: TestServer;
const id: Record<string, string> = {};
const HOUR = 3_600_000;

const MATCH = `id status minute home_score away_score start_time round
  competition { name short_name } home_team { short_code } away_team { short_code }
  split { home_win draw away_win total }`;
const list = (status: string, extra = "", first = 20, after?: string) =>
  server.gql(`query($first: Int, $after: String) { matches(status: ${status}${extra}, first: $first, after: $after) { items { ${MATCH} } next_cursor } }`, { first, after });
const codes = (r: Awaited<ReturnType<TestServer["gql"]>>) =>
  r.data.matches.items.map((m: { home_team: { short_code: string }; away_team: { short_code: string } }) => `${m.home_team.short_code}-${m.away_team.short_code}`);

beforeAll(async () => {
  server = await TestServer.start({ mailer: new MailCatcher() });
});
afterAll(() => server.close());

beforeEach(async () => {
  await DatabaseCleaner.clean();
  const sport = await prisma.sport.create({ data: { slug: "football", name: "Football" } });
  const epl = await prisma.competition.create({ data: { sport_id: sport.id, name: "Premier League", short_name: "EPL" } });
  const npfl = await prisma.competition.create({ data: { sport_id: sport.id, name: "NPFL", short_name: "NPFL" } });
  id.epl = epl.id;
  for (const code of ["ARS", "CHE", "LIV", "MCI", "ENY", "RAN"]) {
    id[code] = (await prisma.team.create({ data: { sport_id: sport.id, name: code, short_code: code } })).id;
  }
  const match = (home: string, away: string, competition: string, status: "UPCOMING" | "LIVE" | "COMPLETED", offsetHours: number, extra = {}) =>
    prisma.match.create({ data: { home_team_id: id[home], away_team_id: id[away], competition_id: competition, status, start_time: new Date(Date.now() + offsetHours * HOUR), ...extra } });

  await match("LIV", "MCI", epl.id, "UPCOMING", 48);
  await match("ENY", "RAN", npfl.id, "UPCOMING", 24);
  const live = await match("ARS", "CHE", epl.id, "LIVE", -1, { minute: 67, home_score: 2, away_score: 1, home_win_count: 6, draw_count: 3, away_win_count: 1, round: "Matchday 8" });
  id.live = live.id;
  await prisma.matchEvent.createMany({ data: [
    { match_id: live.id, team_id: id.ARS, type: "GOAL", minute: 58, player_name: "Ødegaard" },
    { match_id: live.id, team_id: id.ARS, type: "GOAL", minute: 23, player_name: "Saka" },
    { match_id: live.id, team_id: id.CHE, type: "PENALTY_GOAL", minute: 41, player_name: "Palmer", detail: "pen" },
  ] });
  await match("CHE", "LIV", epl.id, "COMPLETED", -72, { home_score: 0, away_score: 0 });
  await match("MCI", "ARS", epl.id, "COMPLETED", -24, { home_score: 1, away_score: 2 });
});

describe("matches", () => {
  it("lists upcoming soonest first and completed most recent first", async () => {
    expect(codes(await list("UPCOMING"))).toEqual(["ENY-RAN", "LIV-MCI"]);
    expect(codes(await list("COMPLETED"))).toEqual(["MCI-ARS", "CHE-LIV"]);
    expect(codes(await list("LIVE"))).toEqual(["ARS-CHE"]);
  });

  it("filters by competition and by team", async () => {
    expect(codes(await list("UPCOMING", `, competition_id: "${id.epl}"`))).toEqual(["LIV-MCI"]);
    expect(codes(await list("COMPLETED", `, team_id: "${id.ARS}"`))).toEqual(["MCI-ARS"]);
  });

  it("pages in order without gaps", async () => {
    const first = (await list("COMPLETED", "", 1)).data.matches;
    const second = (await list("COMPLETED", "", 1, first.next_cursor)).data.matches;
    expect([...first.items, ...second.items].map((m: { id: string }) => m.id)).toHaveLength(2);
    expect(second.next_cursor).toBeNull();
    expect(first.items[0].id).not.toBe(second.items[0].id);
  });

  it("shows one match with its events in minute order and the fans' split", async () => {
    const { data } = await server.gql(`query($id: ID!) { match(id: $id) { ${MATCH} events { minute player_name type detail } } }`, { id: id.live });
    expect(data.match).toMatchObject({
      status: "LIVE", minute: 67, home_score: 2, away_score: 1, round: "Matchday 8",
      competition: { name: "Premier League", short_name: "EPL" },
      split: { home_win: 6, draw: 3, away_win: 1, total: 10 },
    });
    expect(data.match.events.map((e: { minute: number; player_name: string }) => `${e.minute} ${e.player_name}`)).toEqual(["23 Saka", "41 Palmer", "58 Ødegaard"]);
    expect((await server.gql(`{ match(id: "00000000-0000-0000-0000-000000000000") { id } }`)).data.match).toBeNull();
  });
});
