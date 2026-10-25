import { PredictionOutcome } from "@/prisma/generated/client";
import { BaseSeeder } from "./BaseSeeder";
import { t } from "@/messages";
import { log } from "@/services/logger";

/**
 * Counter seeder class: recomputes the denormalised counters from the
 * seeded rows, so the other seeders don't have to keep them in step.
 * Prediction totals and credibility are set by SettlementSeeder.
 */
export class CounterSeeder extends BaseSeeder {
  async seed(): Promise<void> {
    log.info(t("log.SEED_COUNTERS"));

    await this.countUsers();
    await this.countKicks();
    await this.countMatches();
    await this.countHashtags();
  }

  private async countUsers() {
    const users = await this.prisma.user.findMany({
      select: { id: true, _count: { select: { followers: true, following: true } } },
    });

    for (const { id, _count } of users) {
      await this.prisma.user.update({
        where: { id },
        data: { followers_count: _count.followers, following_count: _count.following },
      });
    }
  }

  private async countKicks() {
    const kicks = await this.prisma.kick.findMany({
      select: { id: true, _count: { select: { replies: true, quotes: true, rekicks: true, reactions: true } } },
    });

    for (const { id, _count } of kicks) {
      await this.prisma.kick.update({
        where: { id },
        data: {
          reply_count: _count.replies,
          quote_count: _count.quotes,
          rekick_count: _count.rekicks,
          reaction_count: _count.reactions,
        },
      });
    }
  }

  private async countMatches() {
    const tallies = await this.prisma.prediction.groupBy({
      by: ["match_id", "outcome"],
      _count: { _all: true },
    });

    const byMatch = new Map<string, Record<PredictionOutcome, number>>();
    for (const { match_id, outcome, _count } of tallies) {
      const tally = byMatch.get(match_id) ?? { HOME_WIN: 0, DRAW: 0, AWAY_WIN: 0 };
      tally[outcome] = _count._all;
      byMatch.set(match_id, tally);
    }

    for (const [id, tally] of byMatch) {
      await this.prisma.match.update({
        where: { id },
        data: { home_win_count: tally.HOME_WIN, draw_count: tally.DRAW, away_win_count: tally.AWAY_WIN },
      });
    }
  }

  private async countHashtags() {
    const hashtags = await this.prisma.hashtag.findMany({
      select: { id: true, _count: { select: { kicks: true } } },
    });

    for (const { id, _count } of hashtags) {
      await this.prisma.hashtag.update({ where: { id }, data: { kick_count: _count.kicks } });
    }
  }
}
