import { DomainEvent, EventName } from "@/shared/events";
import { NotificationDraft, ReactionType } from "../domain";

type Rule<N extends EventName> = (payload: DomainEvent<N>["payload"]) => NotificationDraft;
const none = { kick_id: null, match_id: null, reaction: null };

/** Which event becomes which notification, for whom (decision N1) */
export const EVENT_RULES: { [N in EventName]?: Rule<N> } = {
  "social.UserFollowed": (p) => ({ ...none, recipient_id: p.followed_id, actor_id: p.follower_id, type: "FOLLOW" }),
  "kicks.KickReplied": (p) => ({ ...none, recipient_id: p.parent_author_id, actor_id: p.author_id, type: "REPLY", kick_id: p.kick_id }),
  "kicks.KickQuoted": (p) => ({ ...none, recipient_id: p.quoted_author_id, actor_id: p.author_id, type: "QUOTE", kick_id: p.kick_id }),
  "kicks.UserMentioned": (p) => ({ ...none, recipient_id: p.mentioned_user_id, actor_id: p.author_id, type: "MENTION", kick_id: p.kick_id }),
  "kicks.KickRekicked": (p) => ({ ...none, recipient_id: p.author_id, actor_id: p.user_id, type: "REKICK", kick_id: p.kick_id }),
  "kicks.KickReacted": (p) => ({ ...none, recipient_id: p.author_id, actor_id: p.user_id, type: "REACTION", kick_id: p.kick_id, reaction: p.type as ReactionType }),
  "predictions.PredictionSettled": (p) => ({ ...none, recipient_id: p.user_id, actor_id: null, type: "PREDICTION_SETTLED", match_id: p.match_id }),
};
