// Events this module publishes; live updates and (later) prediction settlement listen to them
declare module "@/shared/events" {
  interface EventMap {
    "matches.MatchUpdated": { match_id: string };
    "matches.MatchEventAdded": { match_id: string; event_id: string };
    "matches.MatchCompleted": { match_id: string };
  }
}

export {};
