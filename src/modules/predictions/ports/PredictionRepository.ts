import { Outcome, PredictionView, ScoringRules } from "../domain";

export type PredictionChange = "created" | "changed" | "unchanged";

/** Reads and writes predictions, with the match's split counters moved in the same transaction */
export interface PredictionRepository {
  save(userId: string, matchId: string, outcome: Outcome, confidence: number): Promise<{ prediction: PredictionView; change: PredictionChange }>;
  /** True when a prediction was removed */
  remove(userId: string, matchId: string): Promise<boolean>;
  find(userId: string, matchId: string): Promise<PredictionView | null>;
  /** Marks a completed match's predictions and the predictors' totals; false if already settled or not completed */
  settle(matchId: string, rules: ScoringRules): Promise<{ settled: boolean; user_ids: string[] }>;
}
