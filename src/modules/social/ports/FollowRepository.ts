import { CursorPosition } from "@/shared/pagination";

export interface FollowEntry {
  user_id: string;
  followed_at: Date;
}

/** Reads and writes follows (and reads blocks), with follower counts kept in the same transaction */
export interface FollowRepository {
  /** True when a new follow was made */
  follow(followerId: string, followedId: string): Promise<boolean>;
  /** True when a follow was removed */
  unfollow(followerId: string, followedId: string): Promise<boolean>;
  blockedEitherWay(a: string, b: string): Promise<boolean>;
  /** Whether `blockerId` blocked `blockedId` (one way) */
  blocked(blockerId: string, blockedId: string): Promise<boolean>;
  mutes(muterId: string, mutedId: string): Promise<boolean>;
  /** People following `userId` (followers) or followed by them (following), newest first */
  list(userId: string, direction: "followers" | "following", after: CursorPosition | null, take: number): Promise<FollowEntry[]>;
  counts(userId: string): Promise<{ followers: number; following: number }>;
  /** Which of `userIds` the viewer follows */
  followedBy(viewerId: string, userIds: string[]): Promise<Set<string>>;
}
