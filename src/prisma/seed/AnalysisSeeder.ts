import { BoardKind, KickType } from "@/prisma/generated/client";
import { BaseSeeder } from "./BaseSeeder";
import { hashtagLinks } from "./hashtags";
import { t } from "@/messages";
import { log } from "@/services/logger";

// Formation board data, schema_version 1 (see docs/mvp-implementation-guide.md)
const ARSENAL_433 = {
  formation: "4-3-3",
  team_color: "#EF0107",
  caption: "In possession · 2-3-5",
  slots: [
    { index: 0, role: "GK", x: 0.06, y: 0.5, label: "Raya", shirt_number: 1 },
    { index: 1, role: "RB", x: 0.3, y: 0.82, label: "White", shirt_number: 4 },
    { index: 2, role: "CB", x: 0.22, y: 0.62, label: "Saliba", shirt_number: 2 },
    { index: 3, role: "CB", x: 0.22, y: 0.38, label: "Gabriel", shirt_number: 6 },
    { index: 4, role: "LB", x: 0.38, y: 0.48, label: "Calafiori", shirt_number: 33 },
    { index: 5, role: "DM", x: 0.42, y: 0.34, label: "Rice", shirt_number: 41 },
    { index: 6, role: "CM", x: 0.6, y: 0.3, label: "Merino", shirt_number: 23 },
    { index: 7, role: "CM", x: 0.6, y: 0.7, label: "Ødegaard", shirt_number: 8 },
    { index: 8, role: "RW", x: 0.76, y: 0.86, label: "Saka", shirt_number: 7 },
    { index: 9, role: "ST", x: 0.8, y: 0.5, label: "Havertz", shirt_number: 29 },
    { index: 10, role: "LW", x: 0.76, y: 0.14, label: "Martinelli", shirt_number: 11 },
  ],
};

/**
 * Analysis seeder class: ANALYSIS kicks with formation boards
 */
export class AnalysisSeeder extends BaseSeeder {
  async seed(): Promise<void> {
    log.info(t("log.SEED_ANALYSIS"));

    const kick = await this.prisma.kick.create({
      data: {
        author_id: await this.lookup.userId("tacticslab"),
        type: KickType.ANALYSIS,
        content: "How Arsenal's 4-3-3 becomes a 2-3-5 in possession: the left-back tucks into midfield, both 8s push into the half-spaces. Five across the last line.",
        match_id: await this.lookup.matchId("seed:match:ARS-CHE"),
        hashtags: hashtagLinks(["ARSCHE", "AnalysisKick"]),
        analysis_board: {
          create: {
            kind: BoardKind.FORMATION,
            sport_id: await this.lookup.sportId("football"),
            team_id: await this.lookup.teamId("ARS"),
            formation: ARSENAL_433.formation,
            schema_version: 1,
            data: ARSENAL_433,
          },
        },
      },
    });
    this.lookup.rememberKick("arsenal-433", kick.id);
  }
}
