import { EventBus } from "@/shared/events";
import { AccountRepository } from "../ports";
import { OneTimeCodes } from "./OneTimeCodes";

/** Confirms the account's email with the code that was sent to it */
export class VerifyEmail {
  constructor(private accounts: AccountRepository, private codes: OneTimeCodes, private events: EventBus) {}

  async execute(userId: string, code: string): Promise<void> {
    const account = await this.accounts.findById(userId);
    if (!account || account.email_verified) return;

    await this.codes.consume(userId, "EMAIL", code);
    await this.accounts.markEmailVerified(userId);
    await this.events.publish("accounts.EmailVerified", { user_id: userId });
  }
}
