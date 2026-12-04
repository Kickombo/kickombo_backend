import { Locale } from "@/messages";
import { CodePurpose } from "../domain";
import { AccountRepository } from "../ports";
import { CodeMail } from "./CodeMail";
import { OneTimeCodes } from "./OneTimeCodes";

const PURPOSE: CodePurpose = "EMAIL";

/** Emails a code that confirms the account's address. False when it is already confirmed */
export class SendEmailVerification {
  constructor(private accounts: AccountRepository, private codes: OneTimeCodes, private mail: CodeMail) {}

  async execute(userId: string, locale: Locale): Promise<boolean> {
    const account = await this.accounts.findById(userId);
    if (!account || account.email_verified) return false;

    const code = await this.codes.issue(account.id, PURPOSE);
    await this.mail.send(account, PURPOSE, code, await this.codes.ttlMinutes(), locale);
    return true;
  }
}
