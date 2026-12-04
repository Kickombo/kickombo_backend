import { EventBus } from "@/shared/events";
import { Settings } from "@/shared/settings";
import { ProviderFixture } from "../domain";
import { MatchDataProvider, MatchSyncRepository } from "../ports";
import { MatchSettings } from "./matchSettings";

const DAY = 86_400_000;

export interface SyncReport {
  fetched: number;
  changed: number;
  new_events: number;
}

/**
 * Brings provider data in and announces what changed: match updates, new
 * events, finished matches. Live polling is skipped when nothing is in play,
 * to save provider requests (decision M3).
 */
export class SyncMatches {
  constructor(
    private provider: MatchDataProvider,
    private repository: MatchSyncRepository,
    private settings: Settings,
    private events: EventBus,
    private now: () => Date = () => new Date()
  ) {}

  async fixtures(): Promise<SyncReport> {
    const now = this.now().getTime();
    const [competitions, ahead, back] = await Promise.all([
      this.settings.get(MatchSettings.competitions),
      this.settings.get(MatchSettings.fixturesDaysAhead),
      this.settings.get(MatchSettings.fixturesDaysBack),
    ]);
    return this.store(await this.provider.fixtures(competitions, new Date(now - back * DAY), new Date(now + ahead * DAY)));
  }

  async live(): Promise<SyncReport> {
    const window = await this.settings.get(MatchSettings.kickoffWindowMinutes);
    const inPlay = await this.repository.inPlay(this.now(), window);
    if (!inPlay.length) return { fetched: 0, changed: 0, new_events: 0 };

    const live = await this.provider.live(await this.settings.get(MatchSettings.competitions));
    // Matches we think are in play but the provider no longer lists as live have just ended (or not begun)
    const liveIds = new Set(live.map((f) => f.external_id));
    const others = inPlay.filter((id) => !liveIds.has(id));
    const finished = others.length ? await this.provider.byIds(others) : [];
    return this.store([...live, ...finished]);
  }

  private async store(fixtures: ProviderFixture[]): Promise<SyncReport> {
    const report: SyncReport = { fetched: fixtures.length, changed: 0, new_events: 0 };
    for (const fixture of fixtures) {
      const result = await this.repository.save(fixture);
      if (result.changed) {
        report.changed++;
        await this.events.publish("matches.MatchUpdated", { match_id: result.match_id });
      }
      for (const event_id of result.new_event_ids) {
        report.new_events++;
        await this.events.publish("matches.MatchEventAdded", { match_id: result.match_id, event_id });
      }
      if (result.became_completed) await this.events.publish("matches.MatchCompleted", { match_id: result.match_id });
    }
    return report;
  }
}
