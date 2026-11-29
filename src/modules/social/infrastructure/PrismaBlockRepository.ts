import { Prisma, PrismaClient } from "@/prisma/generated/client";
import { BlockRepository } from "../ports";

const isUniqueViolation = (error: unknown) => error instanceof Prisma.PrismaClientKnownRequestError && error.code === "P2002";

export class PrismaBlockRepository implements BlockRepository {
  constructor(private prisma: PrismaClient) {}

  async block(blockerId: string, blockedId: string): Promise<boolean> {
    try {
      return await this.prisma.$transaction(async (tx) => {
        await tx.block.create({ data: { blocker_id: blockerId, blocked_id: blockedId } });
        // Follows end both ways (decision S1), with each person's counters moved to match
        for (const [follower, followed] of [[blockerId, blockedId], [blockedId, blockerId]] as const) {
          const { count } = await tx.follow.deleteMany({ where: { follower_id: follower, following_id: followed } });
          if (!count) continue;
          await tx.user.update({ where: { id: follower }, data: { following_count: { decrement: 1 } } });
          await tx.user.update({ where: { id: followed }, data: { followers_count: { decrement: 1 } } });
        }
        return true;
      });
    } catch (error) {
      if (isUniqueViolation(error)) return false; // already blocked
      throw error;
    }
  }

  async unblock(blockerId: string, blockedId: string): Promise<void> {
    await this.prisma.block.deleteMany({ where: { blocker_id: blockerId, blocked_id: blockedId } });
  }

  async mute(muterId: string, mutedId: string): Promise<boolean> {
    const { count } = await this.prisma.mute.createMany({ data: [{ muter_id: muterId, muted_id: mutedId }], skipDuplicates: true });
    return count > 0;
  }

  async unmute(muterId: string, mutedId: string): Promise<void> {
    await this.prisma.mute.deleteMany({ where: { muter_id: muterId, muted_id: mutedId } });
  }

  async blockedAndMutedBy(viewerId: string, userIds: string[]): Promise<{ blocked: Set<string>; muted: Set<string> }> {
    if (!userIds.length) return { blocked: new Set(), muted: new Set() };
    const [blocks, mutes] = await Promise.all([
      this.prisma.block.findMany({ where: { blocker_id: viewerId, blocked_id: { in: userIds } }, select: { blocked_id: true } }),
      this.prisma.mute.findMany({ where: { muter_id: viewerId, muted_id: { in: userIds } }, select: { muted_id: true } }),
    ]);
    return { blocked: new Set(blocks.map((b) => b.blocked_id)), muted: new Set(mutes.map((m) => m.muted_id)) };
  }
}
