import { Settings } from "@/shared/settings";
import { SaveTeamsResult, TeamDataProvider, TeamSyncRepository } from "../ports";
import { MatchSettings } from "./matchSettings";

const MINUTE = 60_000;
const DAY = 1440 * MINUTE;

export interface TeamSyncReport extends SaveTeamsResult {
  competition: string;
  fetched: number;
}

/** Keeps our copy of the provider's teams (names, codes, logo links) fresh, one competition at a time */
export class SyncTeams {
  constructor(
    private provider: TeamDataProvider,
    private repository: TeamSyncRepository,
    private settings: Settings,
    private now: () => Date = () => new Date()
  ) {}

  /** Refreshes the first competition that is due; null when none is */
  async next(): Promise<TeamSyncReport | null> {
    const [competitions, refreshDays, retryMinutes] = await Promise.all([
      this.settings.get(MatchSettings.competitions),
      this.settings.get(MatchSettings.teamsRefreshDays),
      this.settings.get(MatchSettings.teamsRetryMinutes),
    ]);
    const now = this.now();
    const due = {
      now,
      syncedBefore: new Date(now.getTime() - refreshDays * DAY),
      attemptedBefore: new Date(now.getTime() - retryMinutes * MINUTE),
    };
    for (const competition of competitions) {
      if (await this.repository.claim(competition, due)) return this.refresh(competition);
    }
    return null;
  }

  private async refresh(competition: string): Promise<TeamSyncReport> {
    const teams = await this.provider.teams(competition);
    const saved = await this.repository.save(teams);
    await this.repository.finish(competition, this.now());
    return { competition, fetched: teams.length, ...saved };
  }
}
