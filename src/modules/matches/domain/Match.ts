// Plain types only, so the domain can move with the module
export type MatchStatus = "UPCOMING" | "LIVE" | "COMPLETED" | "POSTPONED" | "CANCELLED";
export type MatchEventType = "GOAL" | "PENALTY_GOAL" | "OWN_GOAL" | "YELLOW_CARD" | "RED_CARD" | "SUBSTITUTION";

export interface CompetitionView {
  id: string;
  name: string;
  short_name: string | null;
  country: string | null;
  logo_url: string | null;
}

export interface TeamView {
  id: string;
  name: string;
  short_code: string | null;
  primary_color: string | null;
  logo_url: string | null;
}

export interface MatchEventView {
  id: string;
  type: MatchEventType;
  minute: number;
  team_id: string | null;
  player_name: string | null;
  detail: string | null;
}

/** The fans' prediction split; counts are kept by the predictions feature */
export interface PredictionSplit {
  home_win: number;
  draw: number;
  away_win: number;
  total: number;
}

export interface MatchView {
  id: string;
  competition: CompetitionView;
  round: string | null;
  home_team: TeamView;
  away_team: TeamView;
  start_time: string;
  status: MatchStatus;
  minute: number | null;
  home_score: number | null;
  away_score: number | null;
  split: PredictionSplit;
}
