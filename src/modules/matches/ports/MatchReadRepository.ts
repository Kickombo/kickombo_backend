import { CursorPosition } from "@/shared/pagination";
import { MatchEventView, MatchStatus, MatchView, TeamView } from "../domain";

export interface MatchFilter {
  status: MatchStatus;
  competition_id?: string | null;
  team_id?: string | null;
}

/** Reads matches for lists, the Match Hub and live updates */
export interface MatchReadRepository {
  /** Upcoming and live: soonest first; completed: most recent first */
  list(filter: MatchFilter, after: CursorPosition | null, take: number): Promise<MatchView[]>;
  findByIds(ids: string[]): Promise<MatchView[]>;
  events(matchId: string): Promise<MatchEventView[]>;
  eventById(id: string): Promise<MatchEventView | null>;
  teams(ids: string[]): Promise<TeamView[]>;
  searchTeams(query: string, take: number): Promise<TeamView[]>;
  sportIdBySlug(slug: string): Promise<string | null>;
  clock(id: string): Promise<{ id: string; status: MatchStatus; start_time: Date } | null>;
}
