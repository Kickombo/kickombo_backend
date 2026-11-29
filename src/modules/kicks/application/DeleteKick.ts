import { AppError, ErrorCode } from "@/errors";
import { EventBus } from "@/shared/events";
import { KickRepository } from "../ports";

/**
 * The author removes their kick. It is soft-deleted so replies keep their
 * place in the thread (K6); counters keep counting it, as a recount would.
 */
export class DeleteKick {
  constructor(private kicks: KickRepository, private events: EventBus, private now: () => Date = () => new Date()) {}

  async execute(userId: string, kickId: string): Promise<void> {
    const kick = await this.kicks.findById(kickId);
    if (!kick) throw new AppError(ErrorCode.KICK_NOT_FOUND);
    if (kick.author_id !== userId) throw new AppError(ErrorCode.AUTH_FORBIDDEN);
    if (kick.deleted_at) return;

    await this.kicks.softDelete(kick.id, this.now());
    await this.events.publish("kicks.KickDeleted", { kick_id: kick.id, author_id: kick.author_id });
  }
}
