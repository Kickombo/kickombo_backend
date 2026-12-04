import { EventBus } from "@/shared/events";
import { AccountRepository, Clock, SessionRepository } from "../ports";

/** Moderation's suspension (safety S4): no sign-in, and every open session ends */
export class SuspendAccounts {
  constructor(
    private accounts: AccountRepository,
    private sessions: SessionRepository,
    private clock: Clock,
    private events: EventBus
  ) {}

  /** False when there's no such account */
  async suspend(userId: string): Promise<boolean> {
    const now = this.clock.now();
    if (!(await this.accounts.setSuspended(userId, now))) return false;
    await this.sessions.revokeAllForUser(userId, now);
    await this.events.publish("accounts.AccountSuspended", { user_id: userId });
    return true;
  }

  async lift(userId: string): Promise<boolean> {
    return this.accounts.setSuspended(userId, null);
  }
}
