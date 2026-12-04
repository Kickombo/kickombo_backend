// Plain types only, so the domain can move with the module
export type Outcome = "HOME_WIN" | "DRAW" | "AWAY_WIN";

export interface PredictionView {
  id: string;
  match_id: string;
  user_id: string;
  /** The PREDICTION kick it was posted as, if any (decision P2) */
  kick_id: string | null;
  outcome: Outcome;
  confidence: number;
  is_correct: boolean | null;
  points: number | null;
  settled_at: string | null;
  created_at: string;
}

export type LeaderboardPeriod = "WEEK" | "SEASON";

export interface LeaderboardRow {
  rank: number;
  user_id: string;
  points: number;
  correct: number;
  settled: number;
}

/** What the matches feature tells us about a match before letting anyone predict */
export interface MatchClock {
  id: string;
  status: string;
  start_time: Date;
}
