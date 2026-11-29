// Plain types only, so the domain can move with the module
export type Outcome = "HOME_WIN" | "DRAW" | "AWAY_WIN";

export interface PredictionView {
  id: string;
  match_id: string;
  user_id: string;
  outcome: Outcome;
  confidence: number;
  is_correct: boolean | null;
  points: number | null;
  settled_at: string | null;
  created_at: string;
}

/** What the matches feature tells us about a match before letting anyone predict */
export interface MatchClock {
  id: string;
  status: string;
  start_time: Date;
}
