import { AppError, ErrorCode } from "@/errors";
import { EventBus } from "@/shared/events";
import { Kick, ReactionType } from "../domain";
import { EngagementRepository, KickRepository } from "../ports";

/** React, change or remove a reaction, rekick and undo. Safe to repeat */
export class Engage {
  constructor(private kicks: KickRepository, private engagement: EngagementRepository, private events: EventBus) {}

  async react(userId: string, kickId: string, type: ReactionType): Promise<void> {
    const kick = await this.liveKick(kickId);
    const change = await this.engagement.setReaction(kick.id, userId, type);
    if (change === "added") {
      await this.events.publish("kicks.KickReacted", { kick_id: kick.id, author_id: kick.author_id, user_id: userId, type });
    }
  }

  async unreact(userId: string, kickId: string): Promise<void> {
    await this.existingKick(kickId);
    await this.engagement.removeReaction(kickId, userId);
  }

  async rekick(userId: string, kickId: string): Promise<void> {
    const kick = await this.liveKick(kickId);
    if (await this.engagement.addRekick(kick.id, userId)) {
      await this.events.publish("kicks.KickRekicked", { kick_id: kick.id, author_id: kick.author_id, user_id: userId });
    }
  }

  async undoRekick(userId: string, kickId: string): Promise<void> {
    await this.existingKick(kickId);
    await this.engagement.removeRekick(kickId, userId);
  }

  private async existingKick(id: string): Promise<Kick> {
    const kick = await this.kicks.findById(id);
    if (!kick) throw new AppError(ErrorCode.KICK_NOT_FOUND);
    return kick;
  }

  // Undoing works on a deleted kick; new reactions and rekicks don't
  private async liveKick(id: string): Promise<Kick> {
    const kick = await this.existingKick(id);
    if (kick.deleted_at) throw new AppError(ErrorCode.KICK_NOT_FOUND);
    return kick;
  }
}
