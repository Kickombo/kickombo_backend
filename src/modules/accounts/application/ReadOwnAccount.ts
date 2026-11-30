import { AppError, ErrorCode } from "@/errors";
import { Account } from "../domain";
import { AccountRepository } from "../ports";

/** The signed-in person's own account with their profile row (GET /api/users/profile; kept by decision D11) */
export class ReadOwnAccount {
  constructor(private accounts: AccountRepository) {}

  async execute(userId: string): Promise<Account & { profile: Record<string, unknown> | null }> {
    const account = await this.accounts.findById(userId);
    if (!account) throw new AppError(ErrorCode.USER_NOT_FOUND);
    return { ...account, profile: await this.accounts.profileOf(userId) };
  }
}
