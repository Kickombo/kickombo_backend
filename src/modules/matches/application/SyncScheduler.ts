import { Logger } from "pino";
import { t } from "@/messages";
import { Settings } from "@/shared/settings";
import { MatchSettings } from "./matchSettings";
import { SyncMatches } from "./SyncMatches";

/**
 * Runs the sync on a timer: live every few seconds, fixtures every few hours.
 * Intervals are read from settings on every tick, so admin changes apply at once.
 */
export class SyncScheduler {
  private timer: NodeJS.Timeout | null = null;
  private lastFixtures = 0;
  private running = false;

  constructor(
    private sync: SyncMatches,
    private settings: Settings,
    private log: Pick<Logger, "info" | "error">,
    private now: () => number = Date.now
  ) {}

  start(): void {
    if (this.timer) return;
    this.log.info(t("log.MATCH_SYNC_STARTED"));
    void this.tick();
  }

  stop(): void {
    if (this.timer) clearTimeout(this.timer);
    this.timer = null;
  }

  private async tick(): Promise<void> {
    if (!this.running) {
      this.running = true;
      try {
        const fixturesEvery = (await this.settings.get(MatchSettings.fixturesPollMinutes)) * 60_000;
        if (this.now() - this.lastFixtures >= fixturesEvery) {
          await this.sync.fixtures();
          this.lastFixtures = this.now();
        }
        await this.sync.live();
      } catch (error) {
        this.log.error({ err: error }, t("log.MATCH_SYNC_FAILED"));
      } finally {
        this.running = false;
      }
    }
    const liveEvery = (await this.settings.get(MatchSettings.livePollSeconds).catch(() => 15)) * 1000;
    this.timer = setTimeout(() => void this.tick(), liveEvery);
  }
}
