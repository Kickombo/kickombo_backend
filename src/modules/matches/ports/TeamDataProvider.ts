import { ProviderTeam } from "../domain";

/** Where club details come from. Separate from match data, so each can use a different source */
export interface TeamDataProvider {
  /** Every team in this competition, in the newest season the provider lets us read */
  teams(competitionId: string): Promise<ProviderTeam[]>;
}
