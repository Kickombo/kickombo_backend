import { CursorPosition } from "@/shared/pagination";
import { Kick, KickType, ReactionCounts } from "../domain";

export interface NewKick {
  author_id: string;
  type: KickType;
  content: string;
  match_id: string | null;
  reply_to_id: string | null;
  quoted_kick_id: string | null;
  hashtags: string[];
}

/** Reads and writes kicks, hashtags and their counters */
export interface KickRepository {
  /** Creates the kick, its hashtags, and bumps the parent's, quoted kick's and hashtags' counters, in one transaction */
  create(data: NewKick): Promise<Kick>;
  findById(id: string): Promise<Kick | null>;
  findManyByIds(ids: string[]): Promise<Kick[]>;
  softDelete(id: string, at: Date): Promise<void>;
  reactionCounts(kickIds: string[]): Promise<Map<string, ReactionCounts>>;
  /** Replies to a kick, newest first, after the cursor */
  replies(kickId: string, after: CursorPosition | null, take: number): Promise<Kick[]>;
}
