import { EventBus } from "@/shared/events";
import { Settings } from "@/shared/settings";
import { MediaRepository } from "../ports";
import { later } from "./mediaSettings";

/** Marks files for the clean-up when something elsewhere stops using them (plan 0011, C1) */
export class MediaLifecycle {
  constructor(
    private media: MediaRepository,
    private settings: Settings,
    private now: () => Date = () => new Date()
  ) {}

  listen(events: EventBus): void {
    // A deleted kick's files stay a while, so moderators can still see what was posted
    events.handleOnce("kicks.KickDeleted", "media.mark_deleted_kick", async ({ payload }) =>
      this.media.markForKick(payload.kick_id, await later.deletedKick(this.settings, this.now())));
    // A replaced avatar or banner is treated like an unused upload
    events.handleOnce("accounts.ProfileImageReplaced", "media.mark_replaced_image", async ({ payload }) =>
      this.media.markByUrl(payload.user_id, payload.previous_url, await later.unused(this.settings, this.now())));
  }
}
