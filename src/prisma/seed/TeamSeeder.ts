import { BaseSeeder } from "./BaseSeeder";
import { t } from "@/messages";
import { log } from "@/services/logger";

const BADGE = "https://resources.premierleague.com/premierleague/badges";

// [short code, name, country, primary colour, secondary colour, logo]
const TEAMS: [string, string, string, string, string, string | null][] = [
  ["ARS", "Arsenal", "England", "#EF0107", "#FFFFFF", `${BADGE}/t3.png`],
  ["CHE", "Chelsea", "England", "#034694", "#FFFFFF", `${BADGE}/t8.png`],
  ["LIV", "Liverpool", "England", "#C8102E", "#F6EB61", `${BADGE}/t14.png`],
  ["MCI", "Manchester City", "England", "#6CABDD", "#1C2C5B", `${BADGE}/t43.png`],
  ["MUN", "Manchester United", "England", "#DA291C", "#FBE122", `${BADGE}/t1.png`],
  ["TOT", "Tottenham Hotspur", "England", "#132257", "#FFFFFF", `${BADGE}/t6.png`],
  ["ENY", "Enyimba", "Nigeria", "#0B6B3A", "#FFFFFF", null],
  ["RAN", "Rangers International", "Nigeria", "#C8102E", "#FFFFFF", null],
  ["KAN", "Kano Pillars", "Nigeria", "#2C6E2F", "#FFD100", null],
  ["REM", "Remo Stars", "Nigeria", "#5A2A82", "#FFFFFF", null],
  ["RIV", "Rivers United", "Nigeria", "#1C3F94", "#FFFFFF", null],
  ["3SC", "Shooting Stars", "Nigeria", "#E30613", "#1C3F94", null],
];

/**
 * Team seeder class
 */
export class TeamSeeder extends BaseSeeder {
  async seed(): Promise<void> {
    log.info(t("log.SEED_TEAMS"));

    const sportId = await this.lookup.sportId("football");

    await this.prisma.team.createMany({
      data: TEAMS.map(([code, name, country, primary, secondary, logo]) => ({
        external_id: `seed:team:${code}`,
        sport_id: sportId,
        name,
        short_code: code,
        country,
        primary_color: primary,
        secondary_color: secondary,
        logo_url: logo,
      })),
    });
  }
}
