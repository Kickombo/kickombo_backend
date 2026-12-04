import { ProviderFixture } from "../domain";

export interface SaveResult {
  match_id: string;
  /** Status, minute, score or kick-off time changed (or the match is new) */
  changed: boolean;
  became_completed: boolean;
  new_event_ids: string[];
}

/** Writes provider data: competitions, teams, matches and events, matched by the provider's ids */
export interface MatchSyncRepository {
  save(fixture: ProviderFixture): Promise<SaveResult>;
  /** Provider ids of matches live or about to start or recently started and not finished: worth a live poll */
  inPlay(now: Date, kickoffWindowMinutes: number): Promise<string[]>;
}
