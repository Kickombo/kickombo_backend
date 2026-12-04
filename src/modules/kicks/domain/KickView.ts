import { KickType, ReactionCounts, ReactionType } from "./Kick";

export interface KickAuthor {
  id: string;
  username: string;
  display_name: string;
  avatar_url: string | null;
  verification: string | null;
  is_verified: boolean;
  is_premium: boolean;
  credibility_score: number;
  predictions_settled: number;
}

export interface KickMediaView {
  id: string;
  kind: "IMAGE" | "VIDEO";
  url: string;
  mime_type: string;
  width: number | null;
  height: number | null;
  duration_ms: number | null;
}

/**
 * A kick as clients see it. A deleted kick keeps its place (id, time, reply
 * link) but shows no author, text or media (decision K6).
 */
export interface KickView {
  id: string;
  type: KickType;
  deleted: boolean;
  author: KickAuthor | null;
  content: string | null;
  hashtags: string[];
  media: KickMediaView[];
  match_id: string | null;
  reply_to_id: string | null;
  quoted_kick: KickView | null;
  counts: { replies: number; rekicks: number; quotes: number; reactions: number };
  reactions: ReactionCounts;
  /** 0 none, 1 Hot take, 2 Heating up, 3 On fire (decided by the community, K12) */
  heat: number;
  /** The signed-in viewer's own reaction and rekick; null when signed out */
  viewer: { reaction: ReactionType | null; rekicked: boolean } | null;
  created_at: string;
}
