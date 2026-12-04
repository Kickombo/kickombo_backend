import { AppError, ErrorCode } from "@/errors";
import { EventBus } from "@/shared/events";
import { BlockRepository, People } from "../ports";

/** Block, unblock, mute and unmute (decisions S1, S2). Safe to repeat; the other person isn't told */
export class BlockUsers {
  constructor(
    private blocks: BlockRepository,
    private people: People,
    private events: EventBus
  ) {}

  async block(blockerId: string, blockedId: string): Promise<void> {
    if (blockerId === blockedId) throw new AppError(ErrorCode.SOCIAL_CANNOT_BLOCK_SELF);
    await this.mustExist(blockedId);
    if (await this.blocks.block(blockerId, blockedId)) {
      await this.events.publish("social.UserBlocked", { blocker_id: blockerId, blocked_id: blockedId });
    }
  }

  unblock(blockerId: string, blockedId: string): Promise<void> {
    return this.blocks.unblock(blockerId, blockedId);
  }

  async mute(muterId: string, mutedId: string): Promise<void> {
    if (muterId === mutedId) throw new AppError(ErrorCode.SOCIAL_CANNOT_MUTE_SELF);
    await this.mustExist(mutedId);
    if (await this.blocks.mute(muterId, mutedId)) {
      await this.events.publish("social.UserMuted", { muter_id: muterId, muted_id: mutedId });
    }
  }

  unmute(muterId: string, mutedId: string): Promise<void> {
    return this.blocks.unmute(muterId, mutedId);
  }

  private async mustExist(userId: string): Promise<void> {
    const [user] = await this.people.summaries([userId]);
    if (!user) throw new AppError(ErrorCode.USER_NOT_FOUND);
  }
}
