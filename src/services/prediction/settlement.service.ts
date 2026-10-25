import { MatchStatus, NotificationType, PrismaClient } from "@/prisma/generated/client";
import { AppError, ErrorCode } from "@/errors";
import { PredictionScoringService } from "./scoring.service";

/**
 * Settles a completed match's predictions: marks each correct or wrong,
 * awards points, refreshes the predictors' totals and credibility, and
 * notifies them. Safe to call more than once; a settled match is skipped.
 */
export class PredictionSettlementService {
  constructor(
    private prisma: PrismaClient,
    private scoring: PredictionScoringService = new PredictionScoringService()
  ) {}

  /**
   * @returns false when the match is not completed or was already settled
   */
  async settleMatch(matchId: string): Promise<boolean> {
    const match = await this.prisma.match.findUniqueOrThrow({ where: { id: matchId } });
    if (match.settled_at || match.status !== MatchStatus.COMPLETED) return false;
    if (match.home_score === null || match.away_score === null) {
      throw new AppError(ErrorCode.MATCH_SCORE_MISSING, { details: { match_id: matchId } });
    }

    const result = this.scoring.resultOf(match.home_score, match.away_score);
    const total = match.home_win_count + match.draw_count + match.away_win_count;
    const tally = { HOME_WIN: match.home_win_count, DRAW: match.draw_count, AWAY_WIN: match.away_win_count };
    const predictions = await this.prisma.prediction.findMany({ where: { match_id: matchId } });

    await this.prisma.$transaction(async (tx) => {
      const settledAt = new Date();
      for (const prediction of predictions) {
        const isCorrect = prediction.outcome === result;
        const pickShare = total === 0 ? 1 : tally[prediction.outcome] / total;
        await tx.prediction.update({
          where: { id: prediction.id },
          data: {
            is_correct: isCorrect,
            points: this.scoring.pointsFor(prediction.outcome, isCorrect, pickShare),
            settled_at: settledAt,
          },
        });
      }

      for (const userId of new Set(predictions.map((p) => p.user_id))) {
        await this.refreshUserStats(tx, userId);
      }

      await tx.notification.createMany({
        data: predictions.map((p) => ({
          recipient_id: p.user_id,
          type: NotificationType.PREDICTION_SETTLED,
          match_id: matchId,
        })),
      });

      await tx.match.update({ where: { id: matchId }, data: { settled_at: settledAt } });
    });

    return true;
  }

  // Recomputed from the user's settled predictions, so it can never drift
  private async refreshUserStats(
    tx: Parameters<Parameters<PrismaClient["$transaction"]>[0]>[0],
    userId: string
  ) {
    const settled = await tx.prediction.findMany({
      where: { user_id: userId, settled_at: { not: null } },
      select: { is_correct: true, points: true },
    });
    const correct = settled.filter((p) => p.is_correct).length;

    await tx.user.update({
      where: { id: userId },
      data: {
        predictions_settled: settled.length,
        predictions_correct: correct,
        prediction_points: this.scoring.totalPoints(settled.map((p) => p.points ?? 0)),
        credibility_score: this.scoring.credibility(correct, settled.length),
      },
    });
  }
}
