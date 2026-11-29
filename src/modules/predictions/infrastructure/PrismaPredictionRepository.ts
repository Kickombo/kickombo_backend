import { Prisma, PrismaClient } from "@/prisma/generated/client";
import { Outcome, PredictionView, Scoring, ScoringRules } from "../domain";
import { PredictionChange, PredictionRepository } from "../ports";

// The match's split counters (they sit on `matches` but belong to this module, decision K1)
const COUNTER: Record<Outcome, "home_win_count" | "draw_count" | "away_win_count"> = {
  HOME_WIN: "home_win_count",
  DRAW: "draw_count",
  AWAY_WIN: "away_win_count",
};

type Row = { id: string; match_id: string; user_id: string; outcome: Outcome; confidence: number; is_correct: boolean | null; points: number | null; settled_at: Date | null; created_at: Date };
const view = (r: Row): PredictionView => ({ ...r, settled_at: r.settled_at?.toISOString() ?? null, created_at: r.created_at.toISOString() });
const isUniqueViolation = (e: unknown) => e instanceof Prisma.PrismaClientKnownRequestError && e.code === "P2002";

export class PrismaPredictionRepository implements PredictionRepository {
  constructor(private prisma: PrismaClient) {}

  async save(userId: string, matchId: string, outcome: Outcome, confidence: number, retried = false): Promise<{ prediction: PredictionView; change: PredictionChange }> {
    try {
      return await this.prisma.$transaction(async (tx) => {
        const key = { user_id_match_id: { user_id: userId, match_id: matchId } };
        const existing = await tx.prediction.findUnique({ where: key });
        if (!existing) {
          const created = await tx.prediction.create({ data: { user_id: userId, match_id: matchId, outcome, confidence } });
          await tx.match.update({ where: { id: matchId }, data: { [COUNTER[outcome]]: { increment: 1 } } });
          return { prediction: view(created), change: "created" as const };
        }
        const updated = await tx.prediction.update({ where: key, data: { outcome, confidence } });
        if (existing.outcome === outcome) return { prediction: view(updated), change: "unchanged" as const };
        await tx.match.update({
          where: { id: matchId },
          data: { [COUNTER[existing.outcome]]: { decrement: 1 }, [COUNTER[outcome]]: { increment: 1 } },
        });
        return { prediction: view(updated), change: "changed" as const };
      });
    } catch (error) {
      // Two first picks at once: the other created the row, so this one is a change
      if (!retried && isUniqueViolation(error)) return this.save(userId, matchId, outcome, confidence, true);
      throw error;
    }
  }

  remove(userId: string, matchId: string): Promise<boolean> {
    return this.prisma.$transaction(async (tx) => {
      const existing = await tx.prediction.findUnique({ where: { user_id_match_id: { user_id: userId, match_id: matchId } } });
      if (!existing) return false;
      await tx.prediction.delete({ where: { id: existing.id } });
      await tx.match.update({ where: { id: matchId }, data: { [COUNTER[existing.outcome]]: { decrement: 1 } } });
      return true;
    });
  }

  async find(userId: string, matchId: string): Promise<PredictionView | null> {
    const row = await this.prisma.prediction.findUnique({ where: { user_id_match_id: { user_id: userId, match_id: matchId } } });
    return row && view(row);
  }

  async settle(matchId: string, rules: ScoringRules): Promise<{ settled: boolean; user_ids: string[] }> {
    const scoring = new Scoring(rules);
    return this.prisma.$transaction(async (tx) => {
      // Lock the match row so two settlements at once can't both run
      const [match] = await tx.$queryRaw<{ status: string; settled_at: Date | null; home_score: number | null; away_score: number | null; home_win_count: number; draw_count: number; away_win_count: number }[]>`
        SELECT status, settled_at, home_score, away_score, home_win_count, draw_count, away_win_count FROM matches WHERE id = ${matchId} FOR UPDATE`;
      if (!match || match.settled_at || match.status !== "COMPLETED" || match.home_score === null || match.away_score === null) {
        return { settled: false, user_ids: [] };
      }

      const result = Scoring.resultOf(match.home_score, match.away_score);
      const tally: Record<Outcome, number> = { HOME_WIN: match.home_win_count, DRAW: match.draw_count, AWAY_WIN: match.away_win_count };
      const total = tally.HOME_WIN + tally.DRAW + tally.AWAY_WIN;
      const settledAt = new Date();
      const predictions = await tx.prediction.findMany({ where: { match_id: matchId } });

      for (const p of predictions) {
        const isCorrect = p.outcome === result;
        const share = total === 0 ? 1 : tally[p.outcome] / total;
        await tx.prediction.update({
          where: { id: p.id },
          data: { is_correct: isCorrect, points: scoring.pointsFor(p.outcome, isCorrect, share), settled_at: settledAt },
        });
      }

      const userIds = [...new Set(predictions.map((p) => p.user_id))];
      for (const userId of userIds) {
        // Recomputed from all of the user's settled predictions, so the totals can't drift
        const settled = await tx.prediction.findMany({ where: { user_id: userId, settled_at: { not: null } }, select: { is_correct: true, points: true } });
        const correct = settled.filter((s) => s.is_correct).length;
        await tx.user.update({
          where: { id: userId },
          data: {
            predictions_settled: settled.length,
            predictions_correct: correct,
            prediction_points: Scoring.total(settled.map((s) => s.points ?? 0)),
            credibility_score: Scoring.credibility(correct, settled.length),
          },
        });
      }

      await tx.match.update({ where: { id: matchId }, data: { settled_at: settledAt } });
      return { settled: true, user_ids: userIds };
    });
  }
}
