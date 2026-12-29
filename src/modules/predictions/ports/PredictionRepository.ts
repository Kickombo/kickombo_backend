import { LeaderboardRow, Outcome, PredictionView, ScoringRules } from "../domain";
import { CursorPosition } from "@/shared/pagination";

export type PredictionChange = "created" | "changed" | "unchanged";

/** Reads and writes predictions, with the match's split counters moved in the same transaction */
export interface PredictionRepository {
  save(userId: string, matchId: string, outcome: Outcome, confidence: number): Promise<{ prediction: PredictionView; change: PredictionChange }>;
  /** True when a prediction was removed */
  remove(userId: string, matchId: string): Promise<boolean>;
  find(userId: string, matchId: string): Promise<PredictionView | null>;
  linkKick(predictionId: string, kickId: string): Promise<void>;
  byKickIds(kickIds: string[]): Promise<Map<string, PredictionView>>;
  /** A person's predictions, newest first */
  forUser(userId: string, after: CursorPosition | null, take: number): Promise<PredictionView[]>;
  /** Ranked people (confirmed email only, decision P4); `since` null = season */
  leaderboard(since: Date | null, offset: number, take: number): Promise<LeaderboardRow[]>;
  rankOf(userId: string, since: Date | null): Promise<LeaderboardRow | null>;
  /** A person's totals (the profile tiles) */
  totals(userId: string): Promise<{ credibility_score: number; predictions_settled: number; predictions_correct: number; prediction_points: number }>;
  /** Marks a completed match's predictions and the predictors' totals; false if already settled or not completed */
  settle(matchId: string, rules: ScoringRules): Promise<{ settled: boolean; user_ids: string[] }>;
}
