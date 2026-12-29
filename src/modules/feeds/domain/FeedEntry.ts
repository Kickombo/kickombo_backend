export type FeedKind = "FOLLOWING" | "FOR_YOU" | "LIVE";
/** The profile tabs: everything, only analysis posts, only posts with photos or video */
export type ProfileTab = "KICKS" | "ANALYSIS" | "MEDIA";

/** One line in a feed: a kick, either posted or rekicked by someone */
export interface FeedEntry {
  /** Stable id of the line: k:<kick> for a post, r:<user>:<kick> for a rekick */
  entry_id: string;
  kick_id: string;
  rekicked_by: string | null;
  at: Date;
}
