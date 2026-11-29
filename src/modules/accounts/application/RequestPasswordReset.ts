import { AppError, ErrorCode } from "@/errors";
import { Locale } from "@/messages";
import { AccountRules, CodePurpose } from "../domain";
import { AccountRepository } from "../ports";
import { CodeMail } from "./CodeMail";
import { OneTimeCodes } from "./OneTimeCodes";

/**
 * Emails a password-reset code. Answers the same whether or not the email has
 * an account (and stays quiet when rate limited), so it can't be used to find accounts.
 */
const PURPOSE: CodePurpose = "PASSWORD";

export class RequestPasswordReset {
  constructor(private accounts: AccountRepository, private codes: OneTimeCodes, private mail: CodeMail) {}

  async execute(email: string, locale: Locale): Promise<void> {
    const account = await this.accounts.findByEmail(AccountRules.normaliseEmail(email));
    if (!account) return;

    try {
      const code = await this.codes.issue(account.id, PURPOSE);
      await this.mail.send(account, PURPOSE, code, await this.codes.ttlMinutes(), locale);
    } catch (error) {
      if (error instanceof AppError && error.code === ErrorCode.RATE_LIMITED) return;
      throw error;
    }
  }
}
