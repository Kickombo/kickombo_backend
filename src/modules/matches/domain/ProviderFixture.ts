import { MatchEventType, MatchStatus } from "./Match";

/**
 * A match as any data provider describes it, keyed by the provider's own ids.
 * Each provider adapter translates its API into this shape.
 */
export interface ProviderFixture {
  external_id: string;
  competition: { external_id: string; name: string; short_name?: string | null; country?: string | null; logo_url?: string | null };
  season?: string | null;
  round?: string | null;
  home: ProviderTeam;
  away: ProviderTeam;
  start_time: Date;
  status: MatchStatus;
  minute: number | null;
  home_score: number | null;
  away_score: number | null;
  events: ProviderEvent[];
}

export interface ProviderTeam {
  external_id: string;
  name: string;
  short_code?: string | null;
  country?: string | null;
  logo_url?: string | null;
}

export interface ProviderEvent {
  /** Stable across polls, so an event is stored once */
  external_id: string;
  type: MatchEventType;
  minute: number;
  team_external_id: string | null;
  player_name: string | null;
  detail: string | null;
}
