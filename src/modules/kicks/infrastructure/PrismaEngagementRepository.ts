import { Prisma, PrismaClient } from "@/prisma/generated/client";
import { ReactionType } from "../domain";
import { EngagementRepository, ReactionChange } from "../ports";

const isUniqueViolation = (error: unknown) => error instanceof Prisma.PrismaClientKnownRequestError && error.code === "P2002";

/**
 * Every change touches the row and its counter in one transaction, and only
 * moves the counter when a row was really added or removed, so repeats and
 * double-taps never drift the counts.
 */
export class PrismaEngagementRepository implements EngagementRepository {
  constructor(private prisma: PrismaClient) {}

  async setReaction(kickId: string, userId: string, type: ReactionType): Promise<ReactionChange> {
    try {
      return await this.prisma.$transaction(async (tx) => {
        const existing = await tx.reaction.findUnique({ where: { kick_id_user_id: { kick_id: kickId, user_id: userId } } });
        if (existing?.type === type) return "unchanged";
        if (existing) {
          await tx.reaction.update({ where: { kick_id_user_id: { kick_id: kickId, user_id: userId } }, data: { type } });
          return "changed";
        }
        await tx.reaction.create({ data: { kick_id: kickId, user_id: userId, type } });
        await tx.kick.update({ where: { id: kickId }, data: { reaction_count: { increment: 1 } } });
        return "added";
      });
    } catch (error) {
      // Two taps at once: the other one created the row; this one becomes a change
      if (!isUniqueViolation(error)) throw error;
      await this.prisma.reaction.update({ where: { kick_id_user_id: { kick_id: kickId, user_id: userId } }, data: { type } });
      return "changed";
    }
  }

  removeReaction(kickId: string, userId: string): Promise<boolean> {
    return this.prisma.$transaction(async (tx) => {
      const { count } = await tx.reaction.deleteMany({ where: { kick_id: kickId, user_id: userId } });
      if (count) await tx.kick.update({ where: { id: kickId }, data: { reaction_count: { decrement: count } } });
      return count > 0;
    });
  }

  async addRekick(kickId: string, userId: string): Promise<boolean> {
    try {
      return await this.prisma.$transaction(async (tx) => {
        await tx.rekick.create({ data: { kick_id: kickId, user_id: userId } });
        await tx.kick.update({ where: { id: kickId }, data: { rekick_count: { increment: 1 } } });
        return true;
      });
    } catch (error) {
      if (isUniqueViolation(error)) return false; // already rekicked
      throw error;
    }
  }

  removeRekick(kickId: string, userId: string): Promise<boolean> {
    return this.prisma.$transaction(async (tx) => {
      const { count } = await tx.rekick.deleteMany({ where: { kick_id: kickId, user_id: userId } });
      if (count) await tx.kick.update({ where: { id: kickId }, data: { rekick_count: { decrement: count } } });
      return count > 0;
    });
  }

  async viewerState(kickIds: string[], userId: string) {
    const state = new Map(kickIds.map((id) => [id, { reaction: null as ReactionType | null, rekicked: false }]));
    if (!kickIds.length) return state;
    const [reactions, rekicks] = await Promise.all([
      this.prisma.reaction.findMany({ where: { user_id: userId, kick_id: { in: kickIds } }, select: { kick_id: true, type: true } }),
      this.prisma.rekick.findMany({ where: { user_id: userId, kick_id: { in: kickIds } }, select: { kick_id: true } }),
    ]);
    for (const r of reactions) state.get(r.kick_id)!.reaction = r.type;
    for (const r of rekicks) state.get(r.kick_id)!.rekicked = true;
    return state;
  }
}
