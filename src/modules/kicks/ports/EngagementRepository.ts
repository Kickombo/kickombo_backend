import { ReactionType } from "../domain";

export type ReactionChange = "added" | "changed" | "unchanged";

/** Reactions and rekicks, with the kick's counters kept in the same transaction */
export interface EngagementRepository {
  setReaction(kickId: string, userId: string, type: ReactionType): Promise<ReactionChange>;
  /** True when a reaction was removed */
  removeReaction(kickId: string, userId: string): Promise<boolean>;
  /** True when a new rekick was made */
  addRekick(kickId: string, userId: string): Promise<boolean>;
  /** True when a rekick was undone */
  removeRekick(kickId: string, userId: string): Promise<boolean>;
  /** The viewer's reaction and rekick on each kick */
  viewerState(kickIds: string[], userId: string): Promise<Map<string, { reaction: ReactionType | null; rekicked: boolean }>>;
}
