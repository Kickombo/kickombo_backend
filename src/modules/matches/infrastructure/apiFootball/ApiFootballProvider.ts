import { ProviderFixture } from "../../domain";
import { MatchDataProvider } from "../../ports";
import { ApiFootballClient } from "./ApiFootballClient";
import { ApiFootballMapper } from "./ApiFootballMapper";
import { AfFixture, AfLeague } from "./types";

const IDS_PER_CALL = 20; // API-Football's limit for ?ids=
const day = (d: Date) => d.toISOString().slice(0, 10);
const stripPrefix = (id: string) => id.replace(/^af:/, "");

/**
 * API-Football (decision M1). One request for all live matches, one per league
 * for fixtures (plus one to learn its current season), and batches of 20 by id.
 */
export class ApiFootballProvider implements MatchDataProvider {
  constructor(private client: ApiFootballClient) {}

  async fixtures(competitionIds: string[], from: Date, to: Date): Promise<ProviderFixture[]> {
    const all: ProviderFixture[] = [];
    for (const league of competitionIds) {
      const season = await this.currentSeason(league);
      if (season === null) continue;
      const rows = await this.client.get<AfFixture>("/fixtures", { league, season, from: day(from), to: day(to) });
      all.push(...rows.map(ApiFootballMapper.fixture));
    }
    return all;
  }

  async live(competitionIds: string[]): Promise<ProviderFixture[]> {
    if (!competitionIds.length) return [];
    const rows = await this.client.get<AfFixture>("/fixtures", { live: competitionIds.join("-") });
    return rows.map(ApiFootballMapper.fixture);
  }

  async byIds(externalIds: string[]): Promise<ProviderFixture[]> {
    const ids = externalIds.filter((id) => id.startsWith("af:")).map(stripPrefix);
    const all: ProviderFixture[] = [];
    for (let i = 0; i < ids.length; i += IDS_PER_CALL) {
      const rows = await this.client.get<AfFixture>("/fixtures", { ids: ids.slice(i, i + IDS_PER_CALL).join("-") });
      all.push(...rows.map(ApiFootballMapper.fixture));
    }
    return all;
  }

  private async currentSeason(league: string): Promise<number | null> {
    const [entry] = await this.client.get<AfLeague>("/leagues", { id: league, current: "true" });
    return entry?.seasons.find((s) => s.current)?.year ?? entry?.seasons.at(-1)?.year ?? null;
  }
}
