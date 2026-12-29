// Events this module publishes (decision K7)
declare module "@/shared/events" {
  interface EventMap {
    "social.UserFollowed": { follower_id: string; followed_id: string };
    "social.UserBlocked": { blocker_id: string; blocked_id: string };
    "social.UserMuted": { muter_id: string; muted_id: string };
  }
}

export {};
