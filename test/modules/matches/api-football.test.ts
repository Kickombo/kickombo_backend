import { describe, expect, it } from "vitest";
import { ApiFootballClient, ApiFootballProvider } from "@/modules/matches/infrastructure/apiFootball";
import { FakeApiFootball } from "../../support/FakeApiFootball";

// Samples are written from the documented v3 format (see test/fixtures/api-football/README.md)
const setup = () => {
  const api = new FakeApiFootball();
  api.routes = {
    "/leagues?current&id": "leagues-39",
    "/fixtures?from&league&season&to": "fixtures-39",
    "/fixtures?live": "live",
    "/fixtures?ids": "ids-1002",
  };
  return { api, provider: new ApiFootballProvider(new ApiFootballClient("test-key", "https://v3.football.api-sports.io", api.fetch)) };
};

describe("API-Football provider", () => {
  it("asks for the league's current season, then its fixtures between the dates, with the key", async () => {
    const { api, provider } = setup();
    const fixtures = await provider.fixtures(["39"], new Date("2026-11-28T00:00:00Z"), new Date("2026-12-06T00:00:00Z"));

    expect(api.requests.map((r) => r.key)).toEqual(["test-key", "test-key"]);
    const call = api.requests[1].url.searchParams;
    expect(Object.fromEntries(call)).toEqual({ league: "39", season: "2026", from: "2026-11-28", to: "2026-12-06" });
    expect(fixtures.map((f) => [f.external_id, f.status, f.home.name, f.home.short_code])).toEqual([
      ["af:1001", "UPCOMING", "Arsenal", "ARS"],
      ["af:1000", "COMPLETED", "Liverpool", "LIV"],
    ]);
    expect(fixtures[1]).toMatchObject({ minute: null, home_score: 2, away_score: 0, round: "Regular Season - 13" });
  });

  it("reads a live match: minute, score, and the events we show", async () => {
    const { api, provider } = setup();
    const [live] = await provider.live(["39", "140"]);
    expect(api.requests[0].url.searchParams.get("live")).toBe("39-140");
    expect(live).toMatchObject({ status: "LIVE", minute: 67, home_score: 2, away_score: 1 });
    expect(live.events.map((e) => `${e.minute} ${e.type} ${e.player_name}`)).toEqual([
      "12 GOAL Son Heung-Min",
      "30 PENALTY_GOAL B. Fernandes",
      "45 YELLOW_CARD Casemiro",
      "55 SUBSTITUTION D. Kulusevski",
      "60 RED_CARD Casemiro",
      "66 OWN_GOAL Own goal scorer",
    ]); // the missed penalty and the VAR check are left out
    expect(live.events[0].detail).toBe("assist: J. Maddison");
    expect(live.events[0].team_external_id).toBe("af:team:47");
  });

  it("gives each event the same id on every poll", async () => {
    const { provider } = setup();
    const [a] = await provider.live(["39"]);
    const [b] = await provider.live(["39"]);
    expect(a.events.map((e) => e.external_id)).toEqual(b.events.map((e) => e.external_id));
    expect(new Set(a.events.map((e) => e.external_id)).size).toBe(a.events.length);
  });

  it("fetches by id in batches of 20 and skips ids from other providers", async () => {
    const { api, provider } = setup();
    const ids = [...Array.from({ length: 25 }, (_, i) => `af:${2000 + i}`), "demo:match:1"];
    await provider.byIds(ids);
    expect(api.requests.map((r) => r.url.searchParams.get("ids")!.split("-").length)).toEqual([20, 5]);
  });

  it("turns a quota or key problem reported in the body into an error", async () => {
    const { api, provider } = setup();
    api.routes["/fixtures?live"] = "error-quota";
    await expect(provider.live(["39"])).rejects.toThrow(/request limit/);
  });
});
