// Events this module publishes (decision K7): notifications subscribe to them later
declare module "@/shared/events" {
  interface EventMap {
    "kicks.KickPosted": { kick_id: string; author_id: string; match_id: string | null };
    "kicks.KickReplied": { kick_id: string; author_id: string; parent_kick_id: string; parent_author_id: string };
    "kicks.KickQuoted": { kick_id: string; author_id: string; quoted_kick_id: string; quoted_author_id: string };
    "kicks.UserMentioned": { kick_id: string; author_id: string; mentioned_user_id: string };
    "kicks.KickDeleted": { kick_id: string; author_id: string };
    "kicks.KickReacted": { kick_id: string; author_id: string; user_id: string; type: string };
    "kicks.KickRekicked": { kick_id: string; author_id: string; user_id: string };
    "kicks.KickHeatRose": { kick_id: string; author_id: string; level: number };
  }
}

export {};
