export type NotificationType = "FOLLOW" | "REPLY" | "REKICK" | "QUOTE" | "REACTION" | "MENTION" | "PREDICTION_SETTLED";
export type ReactionType = "LIKE" | "AGREE" | "DISAGREE" | "HOT_TAKE";

/** All, or only what's addressed to you: mentions and replies (decision N7) */
export type NotificationFilter = "ALL" | "MENTIONS";
export const MENTION_TYPES: NotificationType[] = ["MENTION", "REPLY"];

/** What happened, worked out from one event, before any checks */
export interface NotificationDraft {
  recipient_id: string;
  actor_id: string | null;
  type: NotificationType;
  kick_id: string | null;
  match_id: string | null;
  reaction: ReactionType | null;
}

export interface NewNotification extends NotificationDraft {
  event_id: string;
}

export interface NotificationView {
  id: string;
  recipient_id: string;
  actor_id: string | null;
  type: NotificationType;
  kick_id: string | null;
  match_id: string | null;
  reaction: ReactionType | null;
  read_at: Date | null;
  created_at: Date;
}
