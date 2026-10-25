import { KickType, PredictionOutcome } from "@/prisma/generated/client";
import { BaseSeeder } from "./BaseSeeder";
import { hashtagLinks } from "./hashtags";
import { t } from "@/messages";
import { log } from "@/services/logger";

// [username, match, outcome, confidence]
const PREDICTIONS: [string, string, PredictionOutcome, number][] = [
  ["adapredicts", "MUN-TOT", PredictionOutcome.HOME_WIN, 0.8],
  ["kunleonthewing", "MUN-TOT", PredictionOutcome.AWAY_WIN, 0.6],
  ["tacticslab", "KAN-RIV", PredictionOutcome.HOME_WIN, 0.7],
  ["adapredicts", "ENY-REM", PredictionOutcome.DRAW, 0.5],
  ["terracetalk", "ENY-REM", PredictionOutcome.HOME_WIN, 0.9],
  ["kunleonthewing", "ENY-REM", PredictionOutcome.HOME_WIN, 0.6],
  ["tacticslab", "ENY-REM", PredictionOutcome.HOME_WIN, 0.7],
  ["newfan", "ENY-REM", PredictionOutcome.HOME_WIN, 1.0], // Ada's draw had 20% of the vote: upset bonus
  ["tacticslab", "ARS-CHE", PredictionOutcome.HOME_WIN, 0.8],
  ["kunleonthewing", "ARS-CHE", PredictionOutcome.AWAY_WIN, 0.5],
  ["tacticslab", "LIV-MCI", PredictionOutcome.DRAW, 0.6],
  ["terracetalk", "LIV-MCI", PredictionOutcome.AWAY_WIN, 1.0],
];

/**
 * Prediction seeder class: predictions and one PREDICTION kick.
 * Completed matches are settled later by SettlementSeeder.
 */
export class PredictionSeeder extends BaseSeeder {
  async seed(): Promise<void> {
    log.info(t("log.SEED_PREDICTIONS"));

    for (const [username, match, outcome, confidence] of PREDICTIONS) {
      await this.createPrediction(username, match, outcome, confidence);
    }
    await this.createPredictionKick();
  }

  private async createPrediction(
    username: string,
    matchKey: string,
    outcome: PredictionOutcome,
    confidence: number,
    kickId?: string
  ) {
    return this.prisma.prediction.create({
      data: {
        user_id: await this.lookup.userId(username),
        match_id: await this.lookup.matchId(`seed:match:${matchKey}`),
        kick_id: kickId,
        outcome,
        confidence,
      },
    });
  }

  private async createPredictionKick() {
    const kick = await this.prisma.kick.create({
      data: {
        author_id: await this.lookup.userId("adapredicts"),
        type: KickType.PREDICTION,
        content: "Calling it now: Rangers nick this one away from home. Enyimba have conceded first in 4 of their last 5.",
        match_id: await this.lookup.matchId("seed:match:ENY-RAN"),
        hashtags: hashtagLinks(["NPFL", "prediction"]),
      },
    });
    this.lookup.rememberKick("ada-prediction", kick.id);
    await this.createPrediction("adapredicts", "ENY-RAN", PredictionOutcome.AWAY_WIN, 0.7, kick.id);
  }
}
