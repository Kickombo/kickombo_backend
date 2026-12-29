import { ProviderTeam } from "../domain";

export interface SaveTeamsResult {
  created: number;
  updated: number;
}

export interface TeamSyncDue {
  now: Date;
  /** Due when last loaded at or before this */
  syncedBefore: Date;
  /** ...and not tried since this, so a failing provider isn't asked over and over */
  attemptedBefore: Date;
}

export interface TeamSyncRepository {
  /** Takes a competition that is due; false when it isn't, or another process took it */
  claim(competitionId: string, due: TeamSyncDue): Promise<boolean>;
  /** Adds new teams and writes only what changed. Never deletes a team */
  save(teams: ProviderTeam[]): Promise<SaveTeamsResult>;
  finish(competitionId: string, at: Date): Promise<void>;
}
