import { beforeEach, describe, expect, it } from "vitest";
import prisma from "@/prisma/client";
import { SyncTeams } from "@/modules/matches/application";
import type { ProviderTeam } from "@/modules/matches/domain";
import { PrismaTeamSyncRepository } from "@/modules/matches/infrastructure";
import { ApiFootballClient, ApiFootballTeams, Fetch } from "@/modules/matches/infrastructure/apiFootball";
import { FixedSettings } from "@/shared/settings";
import { DatabaseCleaner } from "../../support/DatabaseCleaner";

const HOUR = 3_600_000;
const DAY = 24 * HOUR;
const arsenal: ProviderTeam = { external_id: "af:team:42", name: "Arsenal", short_code: "ARS", country: "England", logo_url: "https://logos/42.png" };
const remo: ProviderTeam = { external_id: "af:team:5191", name: "Remo Stars", short_code: null, country: "Nigeria", logo_url: "https://logos/5191.png" };

let now: Date;
let data: Record<string, ProviderTeam[] | Error>;
let asked: string[];

// A new SyncTeams each time, as after a restart: only the database remembers
const next = () =>
  new SyncTeams(
    { teams: async (id) => { asked.push(id); const found = data[id]; if (found instanceof Error) throw found; return found; } },
    new PrismaTeamSyncRepository(prisma),
    new FixedSettings({ "matches.provider_competitions": ["39", "399"] }),
    () => now
  ).next();
const later = (ms: number) => { now = new Date(now.getTime() + ms); };
const team = (external_id: string) => prisma.team.findUniqueOrThrow({ where: { external_id } });

beforeEach(async () => {
  await DatabaseCleaner.clean();
  now = new Date("2026-12-29T12:00:00Z");
  data = { "39": [arsenal], "399": [remo] };
  asked = [];
});

describe("team sync", () => {
  it("loads each competition once, then waits 7 days, across restarts", async () => {
    expect(await next()).toEqual({ competition: "39", fetched: 1, created: 1, updated: 0 });
    expect(await next()).toMatchObject({ competition: "399", created: 1 });
    expect(await next()).toBeNull();
    later(7 * DAY - HOUR);
    expect(await next()).toBeNull();
    later(HOUR);
    expect(await next()).toMatchObject({ competition: "39", created: 0, updated: 0 });
    expect(asked).toEqual(["39", "399", "39"]);
    expect(await team("af:team:5191")).toMatchObject({ short_code: "REM", logo_url: "https://logos/5191.png" });
  });

  it("writes only what changed, keeps the team's id, and never erases or deletes", async () => {
    await next();
    const before = await team("af:team:42");
    later(7 * DAY);
    await next();
    expect((await team("af:team:42")).updated_at).toEqual(before.updated_at);

    later(7 * DAY);
    data["39"] = [{ ...arsenal, logo_url: "https://logos/new.png", short_code: null, country: null }];
    expect(await next()).toMatchObject({ created: 0, updated: 1 });
    expect(await team("af:team:42")).toMatchObject({ id: before.id, logo_url: "https://logos/new.png", short_code: "ARS", country: "England" });

    later(7 * DAY);
    data["39"] = [];
    await next();
    expect((await team("af:team:42")).id).toBe(before.id);
  });

  it("a failing competition doesn't stop the others and is retried after an hour", async () => {
    data["39"] = new Error("quota");
    await expect(next()).rejects.toThrow("quota");
    expect(await next()).toMatchObject({ competition: "399" });
    expect(await next()).toBeNull();
    data["39"] = [arsenal];
    later(HOUR);
    expect(await next()).toMatchObject({ competition: "39", created: 1 });
  });

  it("two processes never refresh the same competition at once", async () => {
    const reports = await Promise.all([next(), next(), next()]);
    expect(reports.map((r) => r?.competition ?? null).sort()).toEqual(["39", "399", null]);
  });
});

describe("API-Football teams", () => {
  const provider = (answer: (season: string) => object) => {
    const seasons: string[] = [];
    const fetcher: Fetch = async (url) => {
      const { pathname, searchParams } = new URL(url);
      const season = searchParams.get("season") ?? "";
      if (pathname === "/teams") seasons.push(season);
      const body = pathname === "/leagues" ? { errors: [], response: [{ league: { id: 399, name: "NPFL" }, seasons: [2023, 2024, 2025, 2026].map((year) => ({ year, current: year === 2026 })) }] } : answer(season);
      return { ok: true, status: 200, json: async () => body };
    };
    return { seasons, teams: () => new ApiFootballTeams(new ApiFootballClient("k", "https://af.test", fetcher)).teams("399") };
  };
  const rows = { errors: [], response: [{ team: { id: 5191, name: "Remo Stars", code: null, country: "Nigeria", logo: "https://logos/5191.png" }, venue: {} }] };

  it("steps back to the newest season the plan allows", async () => {
    const api = provider((season) => (season > "2024" ? { errors: { plan: "Free plans do not have access to this season, try from 2022 to 2024." }, response: [] } : rows));
    expect(await api.teams()).toEqual([remo]);
    expect(api.seasons).toEqual(["2026", "2025", "2024"]);
  });

  it("uses the newest season when the plan includes it", async () => {
    const api = provider(() => rows);
    await api.teams();
    expect(api.seasons).toEqual(["2026"]);
  });

  it("stops at once on a quota error", async () => {
    const api = provider(() => ({ errors: { requests: "You have reached the request limit for the day" }, response: [] }));
    await expect(api.teams()).rejects.toThrow("request limit");
    expect(api.seasons).toEqual(["2026"]);
  });
});
