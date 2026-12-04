/** Whether the recipient should hear from the actor (blocks either way, the recipient's mutes); the social module provides it */
export interface Silence {
  silenced(recipientId: string, actorId: string): Promise<boolean>;
}

/** Pushes a new notification to its recipient's open connections in this process */
export interface NotificationPush {
  push(recipientId: string, notification: unknown): Promise<void>;
}

/** Display lookups, each batched: accounts, kicks and matches provide them */
export interface People {
  summaries(ids: string[]): Promise<{ id: string }[]>;
}

export interface KickCards {
  views(ids: string[], viewerId?: string): Promise<{ id: string }[]>;
}

export interface MatchCards {
  byIds(ids: string[]): Promise<{ id: string }[]>;
}
