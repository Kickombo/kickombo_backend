import { PrismaClient } from "@/prisma/generated/client";
import { CursorPosition, keysetAfter } from "@/shared/pagination";
import { Kick, REACTION_TYPES, ReactionCounts, emptyReactionCounts } from "../domain";
import { KickRepository, NewKick } from "../ports";

const KICK_SELECT = {
  id: true, author_id: true, type: true, content: true, match_id: true, reply_to_id: true, quoted_kick_id: true,
  reply_count: true, rekick_count: true, quote_count: true, reaction_count: true, deleted_at: true, created_at: true,
} as const;

export class PrismaKickRepository implements KickRepository {
  constructor(private prisma: PrismaClient) {}

  /**
   * Saves the kick and its hashtags, then bumps the shared counters (the parent's
   * replies or quotes, each hashtag's count) as the very last step. Those rows are
   * hot (everyone tagging #ARSCHE, everyone replying to one viral kick), and a row
   * stays locked from its update until the save ends, so updating them last keeps
   * that to one statement instead of the whole save. Still one transaction, so a
   * count never drifts from the kicks.
   */
  create(data: NewKick): Promise<Kick> {
    return this.prisma.$transaction(async (tx) => {
      const kick = await tx.kick.create({
        data: {
          author_id: data.author_id,
          type: data.type,
          content: data.content,
          match_id: data.match_id,
          reply_to_id: data.reply_to_id,
          quoted_kick_id: data.quoted_kick_id,
        },
        select: KICK_SELECT,
      });
      const tags = [...new Set(data.hashtags)];
      let hashtagIds: string[] = [];
      if (tags.length) {
        // A new tag is created at 0; an existing one is left unlocked until the end
        await tx.hashtag.createMany({ data: tags.map((tag) => ({ tag, kick_count: 0 })), skipDuplicates: true });
        hashtagIds = (await tx.hashtag.findMany({ where: { tag: { in: tags } }, select: { id: true } })).map((h) => h.id).sort();
        await tx.kickHashtag.createMany({ data: hashtagIds.map((hashtag_id) => ({ kick_id: kick.id, hashtag_id })) });
      }
      // Hot rows last, in a fixed order (kicks by id, then hashtags) so two saves can't wait on each other in a circle
      const parents: [string, "reply_count" | "quote_count"][] = [];
      if (data.reply_to_id) parents.push([data.reply_to_id, "reply_count"]);
      if (data.quoted_kick_id) parents.push([data.quoted_kick_id, "quote_count"]);
      parents.sort(([a], [b]) => (a < b ? -1 : a > b ? 1 : 0));
      for (const [id, field] of parents) await tx.kick.update({ where: { id }, data: { [field]: { increment: 1 } } });
      if (hashtagIds.length) await tx.hashtag.updateMany({ where: { id: { in: hashtagIds } }, data: { kick_count: { increment: 1 } } });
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
      where: { reply_to_id: kickId, ...keysetAfter(after) },
      orderBy: [{ created_at: "desc" }, { id: "desc" }],
      take,
      select: KICK_SELECT,
    });
  }
}
