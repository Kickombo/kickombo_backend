import { EventBus } from "@/shared/events";
import { RealtimeHub } from "@/shared/realtime";
import { MatchReadRepository } from "../ports";

export const matchTopic = (matchId: string) => `match:${matchId}`;
export const matchEventsTopic = (matchId: string) => `match-events:${matchId}`;

/**
 * Turns match events (from this process or the worker) into live updates for
 * the Match Hub: the full match after a change, and each new event.
 */
export class LiveRelay {
  constructor(private matches: MatchReadRepository, private hub: RealtimeHub) {}

  listen(events: EventBus): void {
    events.subscribe("matches.MatchUpdated", async ({ payload }) => {
      const [match] = await this.matches.findByIds([payload.match_id]);
      if (match) await this.hub.publish(matchTopic(match.id), match);
    });
    // The fans' split moved: same refresh as a score change
    events.subscribe("predictions.SplitChanged", async ({ payload }) => {
      const [match] = await this.matches.findByIds([payload.match_id]);
      if (match) await this.hub.publish(matchTopic(match.id), match);
    });
    events.subscribe("matches.MatchEventAdded", async ({ payload }) => {
      const event = await this.matches.eventById(payload.event_id);
      if (event) await this.hub.publish(matchEventsTopic(payload.match_id), event);
    });
  }
}
