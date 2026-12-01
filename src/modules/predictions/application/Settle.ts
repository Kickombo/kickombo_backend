import { EventBus } from "@/shared/events";
import { Settings } from "@/shared/settings";
import { PredictionRepository } from "../ports";
import { scoringRules } from "./predictionSettings";

/**
 * Settles a match's predictions when it ends: correct or wrong, points, each
 * predictor's totals and credibility. Running it twice changes nothing.
 */
export class Settle {
  constructor(private predictions: PredictionRepository, private settings: Settings, private events: EventBus) {}

  /** Settles whenever the matches feature says a match finished */
  listen(): void {
    this.events.handleOnce("matches.MatchCompleted", "predictions.settle", async ({ payload }) => void (await this.match(payload.match_id)));
  }

  async match(matchId: string): Promise<boolean> {
    const { settled, user_ids } = await this.predictions.settle(matchId, await scoringRules(this.settings));
    for (const user_id of user_ids) await this.events.publish("predictions.PredictionSettled", { match_id: matchId, user_id });
    return settled;
  }
}
