import { ProviderTeam } from "../../domain";
import { TeamDataProvider } from "../../ports";
import { ApiFootballClient } from "./ApiFootballClient";
import { ApiFootballMapper } from "./ApiFootballMapper";
import { ProviderRefusal } from "./ProviderRefusal";
import { AfLeague, AfTeamDetails } from "./types";

const SEASONS_TO_TRY = 5;

/**
 * A league's teams from API-Football. Starts at the newest season and steps
 * back past seasons the plan refuses or that have no teams yet, so a better
 * plan gives newer teams with no code change.
 */
export class ApiFootballTeams implements TeamDataProvider {
  constructor(private client: ApiFootballClient) {}

  async teams(competitionId: string): Promise<ProviderTeam[]> {
    const [entry] = await this.client.get<AfLeague>("/leagues", { id: competitionId });
    const seasons = (entry?.seasons ?? []).map((s) => s.year).sort((a, b) => b - a).slice(0, SEASONS_TO_TRY);

    let refusal: ProviderRefusal | null = null;
    for (const season of seasons) {
      try {
        const rows = await this.client.get<AfTeamDetails>("/teams", { league: competitionId, season });
        if (rows.length) return rows.map(ApiFootballMapper.teamDetails);
      } catch (error) {
        if (!(error instanceof ProviderRefusal) || !error.outsidePlan) throw error;
        refusal = error;
      }
    }
    if (refusal) throw refusal;
    return [];
  }
}
