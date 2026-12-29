import { AppError, ErrorCode } from "@/errors";
import { EventBus } from "@/shared/events";
import { Outcome, PredictionView } from "../domain";
import { MatchClocks, PredictionKicks, PredictionRepository } from "../ports";

/**
 * Make, change or withdraw your prediction on a match (decision P1). Locked
 * from kick-off, checked here on the server whatever the app shows.
 */
export class Predict {
  constructor(
    private predictions: PredictionRepository,
    private matches: MatchClocks,
    private kicks: PredictionKicks,
    private events: EventBus,
    private now: () => Date = () => new Date()
  ) {}

  /** `share` posts it as a PREDICTION kick with your take (decision P2); one kick per prediction */
  async make(userId: string, matchId: string, outcome: Outcome, confidence = 1, share?: { content?: string | null }): Promise<PredictionView> {
    if (!(confidence >= 0 && confidence <= 1)) {
      throw new AppError(ErrorCode.VALIDATION_FAILED, { details: [{ field: "confidence", rule: "between:0,1" }] });
    }
    await this.assertOpen(matchId);
    const { prediction, change } = await this.predictions.save(userId, matchId, outcome, confidence);
    if (change !== "unchanged") await this.events.publish("predictions.SplitChanged", { match_id: matchId });
    if (share && !prediction.kick_id) {
      const kickId = await this.kicks.postPrediction(userId, { content: share.content ?? "", match_id: matchId });
      await this.predictions.linkKick(prediction.id, kickId);
      return { ...prediction, kick_id: kickId };
    }
    return prediction;
  }

  async withdraw(userId: string, matchId: string): Promise<void> {
    await this.assertOpen(matchId);
    const existing = await this.predictions.find(userId, matchId);
    // The kick it was posted as goes too, so no kick shows a pick that no longer exists
    if (existing?.kick_id) await this.kicks.remove(userId, existing.kick_id);
    if (await this.predictions.remove(userId, matchId)) {
      await this.events.publish("predictions.SplitChanged", { match_id: matchId });
    }
  }

  mine(userId: string, matchId: string): Promise<PredictionView | null> {
    return this.predictions.find(userId, matchId);
  }

  private async assertOpen(matchId: string): Promise<void> {
    const match = await this.matches.clock(matchId);
    if (!match) throw new AppError(ErrorCode.MATCH_NOT_FOUND);
    if (match.status !== "UPCOMING" || match.start_time <= this.now()) throw new AppError(ErrorCode.PREDICTION_LOCKED);
  }
}
