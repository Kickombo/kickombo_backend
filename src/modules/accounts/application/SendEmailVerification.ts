import { Locale } from "@/messages";
import { Account } from "../domain";
import { AccountRepository } from "../ports";
import { CodeDelivery, CodeDeliveryReport } from "./CodeDelivery";

/** Emails a code that confirms the account's address. Null when it is already confirmed */
export class SendEmailVerification {
  constructor(private accounts: AccountRepository, private delivery: CodeDelivery) {}

  /** Resend, asked for by the user: EMAIL_NOT_SENT when the email failed and there's no code to show */
  async execute(userId: string, locale: Locale): Promise<CodeDeliveryReport | null> {
    const account = await this.accounts.findById(userId);
    if (!account || account.email_verified) return null;
    return CodeDelivery.ensureUsable(await this.delivery.deliver(account, "EMAIL", locale));
  }

  /** The first code, at sign-up: never fails the sign-up; the report says how the email went */
  forNewAccount(account: Account, locale: Locale): Promise<CodeDeliveryReport> {
    return this.delivery.deliver(account, "EMAIL", locale);
  }
}
