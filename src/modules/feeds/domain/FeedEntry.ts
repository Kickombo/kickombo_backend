export type FeedKind = "FOLLOWING" | "FOR_YOU" | "LIVE";

/** One line in a feed: a kick, either posted or rekicked by someone */
export interface FeedEntry {
  /** Stable id of the line: k:<kick> for a post, r:<user>:<kick> for a rekick */
  entry_id: string;
  kick_id: string;
  rekicked_by: string | null;
  at: Date;
}
