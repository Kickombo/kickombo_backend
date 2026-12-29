// Plain types only, so the domain can move with the module
export type KickType = "STANDARD" | "PREDICTION" | "ANALYSIS";
export type ReactionType = "LIKE" | "AGREE" | "DISAGREE" | "HOT_TAKE";
export const REACTION_TYPES: ReactionType[] = ["LIKE", "AGREE", "DISAGREE", "HOT_TAKE"];

export interface Kick {
  id: string;
  author_id: string;
  type: KickType;
  content: string;
  match_id: string | null;
  reply_to_id: string | null;
  quoted_kick_id: string | null;
  reply_count: number;
  rekick_count: number;
  quote_count: number;
  reaction_count: number;
  deleted_at: Date | null;
  created_at: Date;
}

export type ReactionCounts = Record<ReactionType, number>;

export const emptyReactionCounts = (): ReactionCounts => ({ LIKE: 0, AGREE: 0, DISAGREE: 0, HOT_TAKE: 0 });
