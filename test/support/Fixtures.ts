import type { ProviderFixture } from "@/modules/matches";

/** A provider fixture in the Premier League (provider id 39) for sync tests */
export const fixture = (id: string, startsInMinutes: number, overrides: Partial<ProviderFixture> = {}): ProviderFixture => ({
  external_id: `af:${id}`,
  competition: { external_id: "39", name: "Premier League", short_name: "EPL", country: "England" },
  round: "Matchday 9",
  home: { external_id: `af:team:${id}:home`, name: `${id} Home`, short_code: "HOM" },
  away: { external_id: `af:team:${id}:away`, name: `${id} Away`, short_code: "AWY" },
  start_time: new Date(Date.now() + startsInMinutes * 60_000),
  status: "UPCOMING",
  minute: null,
  home_score: null,
  away_score: null,
  events: [],
  ...overrides,
});
