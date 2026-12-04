import { Logger } from "pino";
import { t } from "@/messages";
import { Settings } from "@/shared/settings";
import { CleanUpMedia } from "./CleanUpMedia";
import { MediaSettings } from "./mediaSettings";

/** Runs the clean-up on a timer; the interval is read from settings each time, so changes apply at once */
export class CleanUpScheduler {
  private timer: NodeJS.Timeout | null = null;

  constructor(
    private cleanUp: CleanUpMedia,
    private settings: Settings,
    private log: Pick<Logger, "info" | "error">
  ) {}

  start(): void {
    if (this.timer) return;
    this.log.info(t("log.MEDIA_CLEANUP_STARTED"));
    void this.tick();
  }

  stop(): void {
    if (this.timer) clearTimeout(this.timer);
    this.timer = null;
  }

  private async tick(): Promise<void> {
    try {
      const result = await this.cleanUp.run();
      if (result.removed || result.failed) this.log.info(result, t("log.MEDIA_CLEANUP_DONE"));
    } catch (error) {
      this.log.error({ err: error }, t("log.MEDIA_CLEANUP_FAILED"));
    }
    const every = (await this.settings.get(MediaSettings.cleanupEveryMinutes).catch(() => 60)) * 60_000;
    this.timer = setTimeout(() => void this.tick(), every);
    this.timer.unref?.();
  }
}
