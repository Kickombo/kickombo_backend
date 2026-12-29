import { AppError, ErrorCode } from "@/errors";
import { Locale } from "@/messages";
import { AccountRules } from "../domain";
import { AccountRepository } from "../ports";
import { CodeDelivery, CodeDeliveryReport } from "./CodeDelivery";

/**
 * Emails a password-reset code. Answers the same whether or not the email has
 * an account (and stays quiet when rate limited), so it can't be used to find accounts.
 * Returns the delivery report only where codes are revealed (local, staging); in production
 * a sent code looks exactly like an unknown email, and a failed one is EMAIL_NOT_SENT.
 */
export class RequestPasswordReset {
  constructor(private accounts: AccountRepository, private delivery: CodeDelivery) {}

  async execute(email: string, locale: Locale): Promise<CodeDeliveryReport | null> {
    const account = await this.accounts.findByEmail(AccountRules.normaliseEmail(email));
    if (!account) return null;

    let report: CodeDeliveryReport;
    try {
      report = CodeDelivery.ensureUsable(await this.delivery.deliver(account, "PASSWORD", locale));
    } catch (error) {
      if (error instanceof AppError && error.code === ErrorCode.RATE_LIMITED) return null;
      throw error;
    }
    return report.code ? report : null;
  }
}
