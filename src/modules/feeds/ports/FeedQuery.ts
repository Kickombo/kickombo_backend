import { CursorPosition } from "@/shared/pagination";
import { FeedEntry, FeedKind } from "../domain";

/** Picks which entries a feed shows, newest first, with blocks and mutes applied */
export interface FeedQuery {
  feed(kind: FeedKind, viewerId: string | null, after: CursorPosition | null, take: number): Promise<FeedEntry[]>;
  /** A person's own kicks (no replies) and rekicks */
  userKicks(userId: string, viewerId: string | null, after: CursorPosition | null, take: number): Promise<FeedEntry[]>;
}
