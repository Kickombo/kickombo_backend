import { Session } from "../domain";
import { Clock, SessionRepository } from "../ports";

export interface SessionView extends Session {
  current: boolean;
}

/** The user's signed-in devices, newest first, marking the one asking */
export class ListSessions {
  constructor(private sessions: SessionRepository, private clock: Clock) {}

  async execute(userId: string, currentSessionId: string): Promise<SessionView[]> {
    const sessions = await this.sessions.listActive(userId, this.clock.now());
    return sessions.map((session) => ({ ...session, current: session.id === currentSessionId }));
  }
}
