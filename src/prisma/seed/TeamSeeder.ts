import { BaseSeeder } from "./BaseSeeder";
import { t } from "@/messages";
import { log } from "@/services/logger";
import { SEED_TEAMS, seedTeamExternalId } from "./seedTeams";

/**
 * Team seeder class
 */
export class TeamSeeder extends BaseSeeder {
  async seed(): Promise<void> {
    log.info(t("log.SEED_TEAMS"));

    const sportId = await this.lookup.sportId("football");

    await this.prisma.team.createMany({
      data: SEED_TEAMS.map(({ code, id, name, country, primary, secondary }) => ({
        external_id: seedTeamExternalId(code),
        sport_id: sportId,
        name,
        short_code: code,
        country,
        primary_color: primary,
        secondary_color: secondary,
        logo_url: `https://media.api-sports.io/football/teams/${id}.png`,
      })),
      // The team sync may already have added some of them
      skipDuplicates: true,
    });
  }
}
