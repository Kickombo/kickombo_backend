import { AppError, ErrorCode } from "@/errors";
import { Clock, SessionRepository } from "../ports";

/** Signs one of the user's devices out (their current one, or another) */
export class SignOutSession {
  constructor(private sessions: SessionRepository, private clock: Clock) {}

  async execute(userId: string, sessionId: string): Promise<void> {
    const session = await this.sessions.findById(sessionId);
    if (!session || session.user_id !== userId) throw new AppError(ErrorCode.RESOURCE_NOT_FOUND);
    if (!session.revoked_at) await this.sessions.revoke(session.id, this.clock.now());
  }
}
