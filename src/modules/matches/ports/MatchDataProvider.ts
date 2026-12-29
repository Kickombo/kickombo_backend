import { ProviderFixture } from "../domain";

/**
 * A live football data source (API-Football today, decision M1). Swapping
 * provider means writing another adapter for this port; nothing else changes.
 */
export interface MatchDataProvider {
  /** Fixtures of these competitions kicking off between `from` and `to` */
  fixtures(competitionIds: string[], from: Date, to: Date): Promise<ProviderFixture[]>;
  /** Matches being played now in these competitions, with their events */
  live(competitionIds: string[]): Promise<ProviderFixture[]>;
  /** These fixtures by the provider's ids (to finish matches that just ended) */
  byIds(externalIds: string[]): Promise<ProviderFixture[]>;
}
