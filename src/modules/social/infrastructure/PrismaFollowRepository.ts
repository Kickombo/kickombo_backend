import { Prisma, PrismaClient } from "@/prisma/generated/client";
import { CursorPosition, keysetAfter } from "@/shared/pagination";
import { FollowEntry, FollowRepository } from "../ports";

const isUniqueViolation = (error: unknown) => error instanceof Prisma.PrismaClientKnownRequestError && error.code === "P2002";

/**
 * Follows, with both people's counters moved in the same transaction and only
 * when a row was really added or removed. The counter columns sit on `users`
 * but belong to this module (decision K1).
 */
export class PrismaFollowRepository implements FollowRepository {
  constructor(private prisma: PrismaClient) {}

  async follow(followerId: string, followedId: string): Promise<boolean> {
    try {
      return await this.prisma.$transaction(async (tx) => {
        await tx.follow.create({ data: { follower_id: followerId, following_id: followedId } });
        await tx.user.update({ where: { id: followerId }, data: { following_count: { increment: 1 } } });
        await tx.user.update({ where: { id: followedId }, data: { followers_count: { increment: 1 } } });
        return true;
      });
    } catch (error) {
      if (isUniqueViolation(error)) return false; // already following
      throw error;
    }
  }

  unfollow(followerId: string, followedId: string): Promise<boolean> {
    return this.prisma.$transaction(async (tx) => {
      const { count } = await tx.follow.deleteMany({ where: { follower_id: followerId, following_id: followedId } });
      if (!count) return false;
      await tx.user.update({ where: { id: followerId }, data: { following_count: { decrement: 1 } } });
      await tx.user.update({ where: { id: followedId }, data: { followers_count: { decrement: 1 } } });
      return true;
    });
  }

  async blockedEitherWay(a: string, b: string): Promise<boolean> {
    const count = await this.prisma.block.count({
      where: { OR: [{ blocker_id: a, blocked_id: b }, { blocker_id: b, blocked_id: a }] },
    });
    return count > 0;
  }

  async blocked(blockerId: string, blockedId: string): Promise<boolean> {
    return (await this.prisma.block.count({ where: { blocker_id: blockerId, blocked_id: blockedId } })) > 0;
  }

  async mutes(muterId: string, mutedId: string): Promise<boolean> {
    return (await this.prisma.mute.count({ where: { muter_id: muterId, muted_id: mutedId } })) > 0;
  }

  async list(userId: string, direction: "followers" | "following", after: CursorPosition | null, take: number): Promise<FollowEntry[]> {
    // followers: rows pointing at the user, keyed by who follows; following: rows from the user, keyed by whom
    const [own, other] = direction === "followers" ? (["following_id", "follower_id"] as const) : (["follower_id", "following_id"] as const);
    const rows = await this.prisma.follow.findMany({
      where: { [own]: userId, ...keysetAfter(after, "created_at", other) },
      orderBy: [{ created_at: "desc" }, { [other]: "desc" }],
      take,
    });
    return rows.map((row) => ({ user_id: row[other], followed_at: row.created_at }));
  }

  async counts(userId: string): Promise<{ followers: number; following: number }> {
    const row = await this.prisma.user.findUnique({ where: { id: userId }, select: { followers_count: true, following_count: true } });
    return { followers: row?.followers_count ?? 0, following: row?.following_count ?? 0 };
  }

  async followedBy(viewerId: string, userIds: string[]): Promise<Set<string>> {
    if (!userIds.length) return new Set();
    const rows = await this.prisma.follow.findMany({
      where: { follower_id: viewerId, following_id: { in: userIds } },
      select: { following_id: true },
    });
    return new Set(rows.map((r) => r.following_id));
  }
}
