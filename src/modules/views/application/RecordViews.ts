import { AppError, ErrorCode } from "@/errors";
import { Throttle } from "@/shared/ratelimit";
import { Settings } from "@/shared/settings";
import { ViewRepository } from "../ports";
import { ViewSettings } from "./viewSettings";

const MAX_BATCH = 50;
const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
// About one batch in this many also clears old daily rows
const CLEAN_EVERY = 200;

/** The app reports kicks that were on screen; each counts once per person per day (decisions V1, V3) */
export class RecordViews {
  constructor(
    private views: ViewRepository,
    private settings: Settings,
    private throttle: Throttle,
    private now: () => Date = () => new Date(),
    private random: () => number = Math.random
  ) {}

  async execute(viewerId: string, kickIds: string[]): Promise<number> {
    if (kickIds.length > MAX_BATCH) throw new AppError(ErrorCode.VALIDATION_FAILED, { details: [{ field: "kick_ids", rule: "max", max: MAX_BATCH }] });
    await this.throttle.check("views", viewerId);
    const ids = [...new Set(kickIds.filter((id) => UUID.test(id)))];
    if (!ids.length) return 0;

    const timeZone = await this.settings.get(ViewSettings.timeZone);
    const today = RecordViews.day(this.now(), timeZone);
    const added = await this.views.record(viewerId, ids, today);
    if (this.random() * CLEAN_EVERY < 1) await this.views.clearBefore(RecordViews.day(new Date(this.now().getTime() - 2 * 86_400_000), timeZone));
    return added;
  }

  /** The calendar day in a time zone, as YYYY-MM-DD */
  static day(at: Date, timeZone: string): string {
    return new Intl.DateTimeFormat("en-CA", { timeZone, year: "numeric", month: "2-digit", day: "2-digit" }).format(at);
  }
}
