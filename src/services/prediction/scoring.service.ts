import { PredictionOutcome } from "@/prisma/generated/client";

/**
 * Kickombo prediction scoring rules (decided 2026-10-25).
 *
 * Points (per settled prediction, summed for the leaderboard):
 *   correct home/away win +3, correct draw +4, wrong -2,
 *   plus an upset bonus of +2 when a correct pick had at most 25% of the
 *   community vote at kick-off. A user's total never goes below 0.
 *
 * Credibility (0-100, shown on profiles and kicks):
 *   100 * (correct + 2) / (settled + 5), so new users start at 40 and a
 *   single lucky call can't reach 100. Shown as "New" below 10 settled.
 */
export class PredictionScoringService {
  static readonly CORRECT_WIN = 3;
  static readonly CORRECT_DRAW = 4;
  static readonly WRONG = -2;
  static readonly UPSET_BONUS = 2;
  static readonly UPSET_MAX_SHARE = 0.25;
  static readonly PRIOR_CORRECT = 2;
  static readonly PRIOR_SETTLED = 5;
  static readonly MIN_SETTLED_FOR_CREDIBILITY = 10;

  /**
   * @param pickShare - share (0..1) of all community predictions for this match that chose the same outcome
   */
  pointsFor(outcome: PredictionOutcome, isCorrect: boolean, pickShare: number): number {
    const S = PredictionScoringService;
    if (!isCorrect) return S.WRONG;

    const base = outcome === PredictionOutcome.DRAW ? S.CORRECT_DRAW : S.CORRECT_WIN;
    return pickShare <= S.UPSET_MAX_SHARE ? base + S.UPSET_BONUS : base;
  }

  totalPoints(points: number[]): number {
    return Math.max(0, points.reduce((sum, p) => sum + p, 0));
  }

  credibility(correct: number, settled: number): number {
    const S = PredictionScoringService;
    return Math.round((100 * (correct + S.PRIOR_CORRECT)) / (settled + S.PRIOR_SETTLED));
  }

  hasEstablishedCredibility(settled: number): boolean {
    return settled >= PredictionScoringService.MIN_SETTLED_FOR_CREDIBILITY;
  }

  resultOf(homeScore: number, awayScore: number): PredictionOutcome {
    if (homeScore > awayScore) return PredictionOutcome.HOME_WIN;
    if (awayScore > homeScore) return PredictionOutcome.AWAY_WIN;
    return PredictionOutcome.DRAW;
  }
}
