import { AppError, ErrorCode } from "@/errors";
import { EventBus } from "@/shared/events";
import { AccountRules } from "../domain";
import { AccountRepository, Clock, PasswordHasher, SessionRepository } from "../ports";
import { OneTimeCodes } from "./OneTimeCodes";

/**
 * Sets a new password with an emailed code, then signs every device out.
 * Receiving the code proves the email address, so it also counts as verified.
 */
export class ResetPassword {
  constructor(
    private accounts: AccountRepository,
    private sessions: SessionRepository,
    private codes: OneTimeCodes,
    private hasher: PasswordHasher,
    private clock: Clock,
    private events: EventBus
  ) {}

  async execute(email: string, code: string, newPassword: string): Promise<void> {
    AccountRules.validatePassword(newPassword);
    const account = await this.accounts.findByEmail(AccountRules.normaliseEmail(email));
    // Same answer as a wrong code, so this can't be used to find accounts
    if (!account) throw new AppError(ErrorCode.AUTH_CODE_INVALID);

    await this.codes.consume(account.id, "PASSWORD", code);
    await this.accounts.updatePasswordHash(account.id, await this.hasher.hash(newPassword));
    if (!account.email_verified) await this.accounts.markEmailVerified(account.id);
    await this.sessions.revokeAllForUser(account.id, this.clock.now());
    await this.events.publish("accounts.PasswordReset", { user_id: account.id });
  }
}
