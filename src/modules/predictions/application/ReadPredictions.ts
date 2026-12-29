import { Page, PageRequest, Pager } from "@/shared/pagination";
import { Settings } from "@/shared/settings";
import { LeaderboardPeriod, LeaderboardRow, PredictionView, WeekStart } from "../domain";
import { PredictionRepository } from "../ports";
import { PredictionSettings } from "./predictionSettings";

// Leaderboard pages are by position, not time: the cursor is the next offset
const encode = (offset: number) => Buffer.from(`o:${offset}`).toString("base64url");
const decode = (cursor?: string | null) => {
  const offset = cursor ? Number(Buffer.from(cursor, "base64url").toString().replace(/^o:/, "")) : 0;
  return Number.isInteger(offset) && offset >= 0 ? offset : 0;
};

/** A person's predictions, the prediction behind a kick, and the leaderboard */
export class ReadPredictions {
  constructor(private predictions: PredictionRepository, private settings: Settings, private now: () => Date = () => new Date()) {}

  async forUser(userId: string, page: PageRequest): Promise<Page<PredictionView>> {
    const pager = new Pager(page);
    const rows = await this.predictions.forUser(userId, pager.after, pager.fetchSize);
    return pager.page(rows, (p) => ({ at: new Date(p.created_at), id: p.id }));
  }

  byKickIds(kickIds: string[]): Promise<Map<string, PredictionView>> {
    return this.predictions.byKickIds(kickIds);
  }

  async leaderboard(period: LeaderboardPeriod, page: { first?: number | null; after?: string | null }): Promise<Page<LeaderboardRow>> {
    const size = Math.min(Math.max(page.first ?? 20, 1), 50);
    const offset = decode(page.after);
    const rows = await this.predictions.leaderboard(await this.since(period), offset, size + 1);
    return { items: rows.slice(0, size), next_cursor: rows.length > size ? encode(offset + size) : null };
  }

  /** The profile's tiles (decision R6): credibility, accuracy, season rank */
  async profileStats(userId: string) {
    const [totals, rank, newBelow] = await Promise.all([
      this.predictions.totals(userId),
      this.predictions.rankOf(userId, null),
      this.settings.get(PredictionSettings.newBelowSettled),
    ]);
    return {
      ...totals,
      is_new: totals.predictions_settled < newBelow,
      accuracy: totals.predictions_settled ? totals.predictions_correct / totals.predictions_settled : null,
      season_rank: rank?.rank ?? null,
    };
  }

  async rankOf(userId: string, period: LeaderboardPeriod): Promise<LeaderboardRow | null> {
    return this.predictions.rankOf(userId, await this.since(period));
  }

  private async since(period: LeaderboardPeriod): Promise<Date | null> {
    if (period === "SEASON") return null;
    const [zone, day] = await Promise.all([this.settings.get(PredictionSettings.timeZone), this.settings.get(PredictionSettings.weekStartDay)]);
    return WeekStart.of(this.now(), zone, day);
  }
}
