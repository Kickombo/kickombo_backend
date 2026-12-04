import { DomainEvent, EventBus, EventMap, EventName } from "@/shared/events";
import { NotificationDraft, NotificationType, NotificationView, ReactionType } from "../domain";
import { NotificationPush, NotificationRepository, Silence } from "../ports";
import { EVENT_RULES } from "./EventRules";

type Recorded = EventMap["notifications.NotificationRecorded"];

/**
 * Turns what happens elsewhere into notifications, and pushes each new one live.
 * Storing is done once per event, by whichever process claims it; that process
 * announces the notification, and every process pushes it to the recipient's
 * connections it holds.
 */
export class RecordNotifications {
  constructor(
    private notifications: NotificationRepository,
    private silence: Silence,
    private pusher: NotificationPush
  ) {}

  listen(events: EventBus): void {
    for (const name of Object.keys(EVENT_RULES) as EventName[]) {
      events.handleOnce(name, "notifications.record", (event) => this.record(event as DomainEvent, events));
    }
    events.subscribe("notifications.NotificationRecorded", ({ payload }) => this.pusher.push(payload.recipient_id, this.view(payload)));
    // A deleted kick takes its notifications with it (decision N5)
    events.handleOnce("kicks.KickDeleted", "notifications.remove_for_kick", ({ payload }) => this.notifications.removeForKick(payload.kick_id));
    // A block clears what's between them; a mute clears what the muted person sent (decisions S1, S2)
    events.handleOnce("social.UserBlocked", "notifications.remove_between",
      ({ payload }) => this.notifications.removeBetween(payload.blocker_id, payload.blocked_id));
    events.handleOnce("social.UserMuted", "notifications.remove_from", ({ payload }) => this.notifications.removeFrom(payload.muted_id, payload.muter_id));
  }

  private async record(event: DomainEvent, events: EventBus): Promise<void> {
    const rule = EVENT_RULES[event.name] as ((payload: unknown) => NotificationDraft) | undefined;
    if (!rule) return;
    const draft = rule(event.payload);
    if (!(await this.wanted(draft))) return;

    const stored = await this.notifications.record({ ...draft, event_id: event.id });
    if (stored) await events.publish("notifications.NotificationRecorded", this.plain(stored));
  }

  private plain(n: NotificationView): Recorded {
    const { id, recipient_id, actor_id, type, kick_id, match_id, reaction } = n;
    return { id, recipient_id, actor_id, type, kick_id, match_id, reaction, created_at: n.created_at.toISOString() };
  }

  // Back from the event's plain data to what the live subscription shows; a new notification is unread
  private view(n: Recorded): NotificationView {
    return { ...n, type: n.type as NotificationType, reaction: n.reaction as ReactionType | null, read_at: null, created_at: new Date(n.created_at) };
  }

  private async wanted(draft: NotificationDraft): Promise<boolean> {
    if (!draft.actor_id) return true;
    if (draft.actor_id === draft.recipient_id) return false;
    return !(await this.silence.silenced(draft.recipient_id, draft.actor_id));
  }
}
