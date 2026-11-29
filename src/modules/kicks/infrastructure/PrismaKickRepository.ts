import { PrismaClient } from "@/prisma/generated/client";
import { CursorPosition } from "@/shared/pagination";
import { Kick, REACTION_TYPES, ReactionCounts, emptyReactionCounts } from "../domain";
import { KickRepository, NewKick } from "../ports";

const KICK_SELECT = {
  id: true, author_id: true, type: true, content: true, match_id: true, reply_to_id: true, quoted_kick_id: true,
  reply_count: true, rekick_count: true, quote_count: true, reaction_count: true, deleted_at: true, created_at: true,
} as const;

/** Newest first, after a cursor: (time, id) strictly smaller */
export const afterCursor = (after: CursorPosition | null, field = "created_at") =>
  after ? { OR: [{ [field]: { lt: after.at } }, { [field]: after.at, id: { lt: after.id } }] } : {};

export class PrismaKickRepository implements KickRepository {
  constructor(private prisma: PrismaClient) {}

  create(data: NewKick): Promise<Kick> {
    return this.prisma.$transaction(async (tx) => {
      const kick = await tx.kick.create({
        data: {
          author_id: data.author_id,
          content: data.content,
          match_id: data.match_id,
          reply_to_id: data.reply_to_id,
          quoted_kick_id: data.quoted_kick_id,
        },
        select: KICK_SELECT,
      });
      if (data.reply_to_id) await tx.kick.update({ where: { id: data.reply_to_id }, data: { reply_count: { increment: 1 } } });
      if (data.quoted_kick_id) await tx.kick.update({ where: { id: data.quoted_kick_id }, data: { quote_count: { increment: 1 } } });
      for (const tag of data.hashtags) {
        const hashtag = await tx.hashtag.upsert({
          where: { tag },
          create: { tag, kick_count: 1 },
          update: { kick_count: { increment: 1 } },
          select: { id: true },
        });
        await tx.kickHashtag.create({ data: { kick_id: kick.id, hashtag_id: hashtag.id } });
      }
      return kick;
    });
  }

  findById(id: string): Promise<Kick | null> {
    return this.prisma.kick.findUnique({ where: { id }, select: KICK_SELECT });
  }

  findManyByIds(ids: string[]): Promise<Kick[]> {
    if (!ids.length) return Promise.resolve([]);
    return this.prisma.kick.findMany({ where: { id: { in: ids } }, select: KICK_SELECT });
  }

  async softDelete(id: string, at: Date): Promise<void> {
    await this.prisma.kick.updateMany({ where: { id, deleted_at: null }, data: { deleted_at: at } });
  }

  async reactionCounts(kickIds: string[]): Promise<Map<string, ReactionCounts>> {
    const counts = new Map<string, ReactionCounts>();
    if (!kickIds.length) return counts;
    const rows = await this.prisma.reaction.groupBy({ by: ["kick_id", "type"], where: { kick_id: { in: kickIds } }, _count: { _all: true } });
    for (const row of rows) {
      const entry = counts.get(row.kick_id) ?? emptyReactionCounts();
      if (REACTION_TYPES.includes(row.type)) entry[row.type] = row._count._all;
      counts.set(row.kick_id, entry);
    }
    return counts;
  }

  replies(kickId: string, after: CursorPosition | null, take: number): Promise<Kick[]> {
    return this.prisma.kick.findMany({
      where: { reply_to_id: kickId, ...afterCursor(after) },
      orderBy: [{ created_at: "desc" }, { id: "desc" }],
      take,
      select: KICK_SELECT,
    });
  }
}
