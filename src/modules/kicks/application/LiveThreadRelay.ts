import { EventBus } from "@/shared/events";
import { RealtimeHub } from "@/shared/realtime";
import { KickViews } from "./KickViews";

export const liveThreadTopic = (matchId: string) => `live-thread:${matchId}`;

/** Pushes every new kick tagged to a match to that match's live thread (decision M6) */
export class LiveThreadRelay {
  constructor(private views: KickViews, private hub: RealtimeHub) {}

  listen(events: EventBus): void {
    events.subscribe("kicks.KickPosted", async ({ payload }) => {
      if (!payload.match_id) return;
      const [kick] = await this.views.byIds([payload.kick_id]);
      if (kick) await this.hub.publish(liveThreadTopic(payload.match_id), kick);
    });
  }
}
