import { AppError, ErrorCode } from "@/errors";
import { EventBus } from "@/shared/events";
import { Settings } from "@/shared/settings";
import { HeatLevel, Kick, ReactionType } from "../domain";
import { EngagementRepository, KickRepository } from "../ports";
import { heatRules } from "./kickSettings";
import { Throttle } from "@/shared/ratelimit";

/** React, change or remove a reaction, rekick and undo. Safe to repeat */
export class Engage {
  constructor(
    private kicks: KickRepository,
    private engagement: EngagementRepository,
    private events: EventBus,
    private settings: Settings,
    private throttle: Throttle
  ) {}

  async react(userId: string, kickId: string, type: ReactionType): Promise<void> {
    await this.throttle.check("reaction", userId);
    const kick = await this.liveKick(kickId);
    // The community decides what is a hot take, not the author (K12)
    if (type === "HOT_TAKE" && userId === kick.author_id) throw new AppError(ErrorCode.KICK_OWN_HOT_TAKE);

    const change = await this.engagement.setReaction(kick.id, userId, type);
    if (change === "added") {
      await this.events.publish("kicks.KickReacted", { kick_id: kick.id, author_id: kick.author_id, user_id: userId, type });
    }
    if (type === "HOT_TAKE" && change !== "unchanged") await this.announceHeat(kick, change === "added");
  }

  // Tells listeners when this hot take pushed the kick up a level
  private async announceHeat(kick: Kick, newReaction: boolean): Promise<void> {
    const [after, current, rules] = await Promise.all([
      this.kicks.reactionCounts([kick.id]).then((counts) => counts.get(kick.id)),
      this.kicks.findById(kick.id),
      heatRules(this.settings),
    ]);
    if (!after || !current) return;
    const level = HeatLevel.of(after.HOT_TAKE, current.reaction_count, rules);
    const before = HeatLevel.of(after.HOT_TAKE - 1, current.reaction_count - (newReaction ? 1 : 0), rules);
    if (level > before) {
      await this.events.publish("kicks.KickHeatRose", { kick_id: kick.id, author_id: kick.author_id, level });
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
