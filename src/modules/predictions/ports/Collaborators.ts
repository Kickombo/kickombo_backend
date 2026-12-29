import { CreateKickInput } from "@/modules/kicks";

/** Posting and removing PREDICTION kicks; the kicks module provides it */
export interface PredictionKicks {
  postPrediction(authorId: string, input: CreateKickInput): Promise<string>;
  remove(authorId: string, kickId: string): Promise<void>;
}

/** Matches to show with predictions; the matches module provides it */
export interface MatchReader {
  byIds(ids: string[]): Promise<{ id: string }[]>;
}

/** Person cards for the leaderboard; the accounts module provides it */
export interface People {
  summaries(ids: string[]): Promise<{ id: string }[]>;
}
