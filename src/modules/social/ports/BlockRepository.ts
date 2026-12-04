/** Blocks and mutes, written by the person doing them */
export interface BlockRepository {
  /** Blocks and drops follows both ways, follower counts kept right; true when it's a new block */
  block(blockerId: string, blockedId: string): Promise<boolean>;
  unblock(blockerId: string, blockedId: string): Promise<void>;
  /** True when it's a new mute */
  mute(muterId: string, mutedId: string): Promise<boolean>;
  unmute(muterId: string, mutedId: string): Promise<void>;
  /** Which of `userIds` the viewer blocked, and which they muted */
  blockedAndMutedBy(viewerId: string, userIds: string[]): Promise<{ blocked: Set<string>; muted: Set<string> }>;
}
