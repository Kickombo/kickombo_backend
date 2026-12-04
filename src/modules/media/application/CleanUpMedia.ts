import { Settings } from "@/shared/settings";
import { MediaRepository, MediaStorage, ProfileImageUse } from "../ports";
import { MediaSettings } from "./mediaSettings";

// A claimed file is held this long: a removal that fails is retried after it
const HOLD_MS = 3_600_000;

export interface CleanUpResult {
  removed: number;
  kept: number;
  failed: number;
}

/**
 * Removes files nothing uses (plan 0011): the bytes from storage first, then the row,
 * so a failure never leaves a file nobody can find. A current avatar or banner is never removed.
 */
export class CleanUpMedia {
  constructor(
    private media: MediaRepository,
    private storage: MediaStorage,
    private profileImages: ProfileImageUse,
    private settings: Settings,
    private now: () => Date = () => new Date()
  ) {}

  async run(): Promise<CleanUpResult> {
    const now = this.now();
    const due = await this.media.claimDue(now, new Date(now.getTime() + HOLD_MS), await this.settings.get(MediaSettings.cleanupBatch));
    const inUse = await this.profileImages.inUse(due.filter((f) => !f.kick_id).map((f) => f.url));
    const result: CleanUpResult = { removed: 0, kept: 0, failed: 0 };

    for (const file of due) {
      if (inUse.has(file.url)) {
        await this.media.markById(file.id, null);
        result.kept++;
        continue;
      }
      try {
        await this.storage.remove(file.storage_key);
        await this.media.remove(file.id);
        result.removed++;
      } catch {
        // Held for an hour, then tried again
        result.failed++;
      }
    }
    return result;
  }
}
