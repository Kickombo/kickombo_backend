import { Logger } from "pino";
import { t } from "@/messages";
import { SyncTeams } from "./SyncTeams";

const MINUTE = 60_000;
// One competition a minute stays under API-Football's free limit of 10 requests a minute
const BETWEEN_COMPETITIONS = MINUTE;
const WHEN_NOTHING_DUE = 10 * MINUTE;

/** Asks for the next due team refresh on a timer of its own, so it never holds up live scores */
export class TeamSyncScheduler {
  private timer: NodeJS.Timeout | null = null;
  private started = false;

  constructor(private sync: SyncTeams, private log: Pick<Logger, "info" | "error">) {}

  start(): void {
    if (this.started) return;
    this.started = true;
    void this.tick();
  }

  stop(): void {
    this.started = false;
    if (this.timer) clearTimeout(this.timer);
    this.timer = null;
  }

  private async tick(): Promise<void> {
    let wait = BETWEEN_COMPETITIONS;
    try {
      const report = await this.sync.next();
      if (report) this.log.info(report, t("log.TEAM_SYNC_DONE"));
      else wait = WHEN_NOTHING_DUE;
    } catch (error) {
      this.log.error({ err: error }, t("log.TEAM_SYNC_FAILED"));
    }
    if (this.started) this.timer = setTimeout(() => void this.tick(), wait);
  }
}
