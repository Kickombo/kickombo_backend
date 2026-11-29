import { Outcome } from "./Prediction";

export interface ScoringRules {
  correctWin: number;
  correctDraw: number;
  wrong: number;
  upsetBonus: number;
  upsetMaxSharePercent: number;
}

// Credibility smoothing: new users start at 40 and one lucky call can't reach 100
const PRIOR_CORRECT = 2;
const PRIOR_SETTLED = 5;

/**
 * The scoring rules decided on 2026-10-25 (mvp-implementation-guide.md, feature 7),
 * with the values supplied from settings.
 */
export class Scoring {
  constructor(private rules: ScoringRules) {}

  /** `pickShare`: share (0..1) of the match's predictions that chose the same outcome */
  pointsFor(outcome: Outcome, isCorrect: boolean, pickShare: number): number {
    if (!isCorrect) return this.rules.wrong;
    const base = outcome === "DRAW" ? this.rules.correctDraw : this.rules.correctWin;
    return pickShare * 100 <= this.rules.upsetMaxSharePercent ? base + this.rules.upsetBonus : base;
  }

  static total(points: number[]): number {
    return Math.max(0, points.reduce((sum, p) => sum + p, 0));
  }

  static credibility(correct: number, settled: number): number {
    return Math.round((100 * (correct + PRIOR_CORRECT)) / (settled + PRIOR_SETTLED));
  }

  static resultOf(homeScore: number, awayScore: number): Outcome {
    if (homeScore > awayScore) return "HOME_WIN";
    if (awayScore > homeScore) return "AWAY_WIN";
    return "DRAW";
  }
}
