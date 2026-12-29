import { PrismaClient } from "@/prisma/generated/client";
import type { AccountEraser } from "@/modules/accounts";

/**
 * Deletes a user in one transaction. The database cascade removes their rows;
 * first, every counter those rows fed on someone else's data is lowered, so
 * other people's numbers stay true. Counters never go below zero.
 *
 * Temporary home: this spans kicks, social and predictions data. When those
 * become modules, each handles its own part (docs/rules/0003).
 */
export class PrismaAccountEraser implements AccountEraser {
  constructor(private prisma: PrismaClient) {}

  async erase(userId: string): Promise<void> {
    await this.prisma.$transaction([
      // People they followed lose a follower; people following them follow one fewer
      this.prisma.$executeRaw`UPDATE users u SET followers_count = GREATEST(u.followers_count - 1, 0)
        FROM follows f WHERE f.follower_id = ${userId} AND u.id = f.following_id`,
      this.prisma.$executeRaw`UPDATE users u SET following_count = GREATEST(u.following_count - 1, 0)
        FROM follows f WHERE f.following_id = ${userId} AND u.id = f.follower_id`,

      // Kicks they reacted to or rekicked
      this.prisma.$executeRaw`UPDATE kicks k SET reaction_count = GREATEST(k.reaction_count - r.n, 0)
        FROM (SELECT kick_id, COUNT(*)::int AS n FROM reactions WHERE user_id = ${userId} GROUP BY kick_id) r WHERE k.id = r.kick_id`,
      this.prisma.$executeRaw`UPDATE kicks k SET rekick_count = GREATEST(k.rekick_count - r.n, 0)
        FROM (SELECT kick_id, COUNT(*)::int AS n FROM rekicks WHERE user_id = ${userId} GROUP BY kick_id) r WHERE k.id = r.kick_id`,

      // Kicks they replied to or quoted
      this.prisma.$executeRaw`UPDATE kicks k SET reply_count = GREATEST(k.reply_count - r.n, 0)
        FROM (SELECT reply_to_id AS id, COUNT(*)::int AS n FROM kicks WHERE author_id = ${userId} AND reply_to_id IS NOT NULL GROUP BY reply_to_id) r WHERE k.id = r.id`,
      this.prisma.$executeRaw`UPDATE kicks k SET quote_count = GREATEST(k.quote_count - r.n, 0)
        FROM (SELECT quoted_kick_id AS id, COUNT(*)::int AS n FROM kicks WHERE author_id = ${userId} AND quoted_kick_id IS NOT NULL GROUP BY quoted_kick_id) r WHERE k.id = r.id`,

      // Hashtags on their kicks
      this.prisma.$executeRaw`UPDATE hashtags h SET kick_count = GREATEST(h.kick_count - r.n, 0)
        FROM (SELECT kh.hashtag_id, COUNT(*)::int AS n FROM kick_hashtags kh JOIN kicks k ON k.id = kh.kick_id
              WHERE k.author_id = ${userId} GROUP BY kh.hashtag_id) r WHERE h.id = r.hashtag_id`,

      // Match prediction tallies
      this.prisma.$executeRaw`UPDATE matches m SET
          home_win_count = GREATEST(m.home_win_count - r.home, 0),
          draw_count = GREATEST(m.draw_count - r.draw, 0),
          away_win_count = GREATEST(m.away_win_count - r.away, 0)
        FROM (SELECT match_id,
                COUNT(*) FILTER (WHERE outcome = 'HOME_WIN')::int AS home,
                COUNT(*) FILTER (WHERE outcome = 'DRAW')::int AS draw,
                COUNT(*) FILTER (WHERE outcome = 'AWAY_WIN')::int AS away
              FROM predictions WHERE user_id = ${userId} GROUP BY match_id) r WHERE m.id = r.match_id`,

      this.prisma.user.delete({ where: { id: userId } }),
    ]);
  }
}
