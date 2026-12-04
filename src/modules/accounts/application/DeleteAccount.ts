import { AppError, ErrorCode } from "@/errors";
import { EventBus } from "@/shared/events";
import { AccountEraser, AccountRepository, PasswordHasher } from "../ports";

/**
 * Permanently deletes the signed-in user's account and everything they made
 * (decision D2 in docs/execution_plan/0002). Asks for the password again.
 */
export class DeleteAccount {
  constructor(
    private accounts: AccountRepository,
    private hasher: PasswordHasher,
    private eraser: AccountEraser,
    private events: EventBus
  ) {}

  async execute(userId: string, password: string): Promise<void> {
    const hash = await this.accounts.findPasswordHash(userId);
    if (!hash || !(await this.hasher.verify(password, hash))) throw new AppError(ErrorCode.AUTH_INVALID_CREDENTIALS);

    await this.eraser.erase(userId);
    await this.events.publish("accounts.AccountDeleted", { user_id: userId });
  }
}
