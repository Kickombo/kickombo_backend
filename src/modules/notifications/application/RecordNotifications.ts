import { DomainEvent, EventBus, EventName } from "@/shared/events";
import { NotificationDraft } from "../domain";
import { NotificationPush, NotificationRepository, Silence } from "../ports";
import { EVENT_RULES } from "./EventRules";

/** Turns what happens elsewhere into notifications, and pushes each new one live */
export class RecordNotifications {
  constructor(
    private notifications: NotificationRepository,
    private silence: Silence,
    private pusher: NotificationPush
  ) {}

  listen(events: EventBus): void {
    for (const name of Object.keys(EVENT_RULES) as EventName[]) {
      events.subscribe(name, (event) => this.handle(event as DomainEvent));
    }
    // A deleted kick takes its notifications with it (decision N5)
    events.subscribe("kicks.KickDeleted", ({ payload }) => this.notifications.removeForKick(payload.kick_id));
    // A block clears what's between them; a mute clears what the muted person sent (decisions S1, S2)
    events.subscribe("social.UserBlocked", ({ payload }) => this.notifications.removeBetween(payload.blocker_id, payload.blocked_id));
    events.subscribe("social.UserMuted", ({ payload }) => this.notifications.removeFrom(payload.muted_id, payload.muter_id));
  }

  async handle(event: DomainEvent): Promise<void> {
    const rule = EVENT_RULES[event.name] as ((payload: unknown) => NotificationDraft) | undefined;
    if (!rule) return;
    const draft = rule(event.payload);
    if (!(await this.wanted(draft))) return;

    const stored = await this.notifications.record({ ...draft, event_id: event.id });
    // Every process gets the event and pushes to the people connected to it
    if (stored) await this.pusher.push(stored.recipient_id, stored);
  }

  private async wanted(draft: NotificationDraft): Promise<boolean> {
    if (!draft.actor_id) return true;
    if (draft.actor_id === draft.recipient_id) return false;
    return !(await this.silence.silenced(draft.recipient_id, draft.actor_id));
  }
}
