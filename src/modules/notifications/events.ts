// Events this module publishes: a notification was stored, so every process can push it
// to the recipient's connections it holds (the work of storing it is done once)
declare module "@/shared/events" {
  interface EventMap {
    "notifications.NotificationRecorded": {
      id: string;
      recipient_id: string;
      actor_id: string | null;
      type: string;
      kick_id: string | null;
      match_id: string | null;
      reaction: string | null;
      created_at: string;
    };
  }
}

export {};
