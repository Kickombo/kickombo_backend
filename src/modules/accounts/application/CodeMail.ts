import { Locale, t } from "@/messages";
import { Mailer } from "@/shared/mail";
import { Account, CodePurpose } from "../domain";

const TEMPLATES = {
  EMAIL: { subject: "mail.VERIFY_EMAIL_SUBJECT", body: "mail.VERIFY_EMAIL_BODY" },
  PASSWORD: { subject: "mail.RESET_PASSWORD_SUBJECT", body: "mail.RESET_PASSWORD_BODY" },
} as const;

/** Emails a one-time code in the user's language */
export class CodeMail {
  constructor(private mailer: Mailer) {}

  async send(account: Account, purpose: CodePurpose, code: string, minutes: number, locale: Locale): Promise<void> {
    const template = TEMPLATES[purpose];
    await this.mailer.send({
      to: account.email,
      subject: t(template.subject, {}, locale),
      text: t(template.body, { name: account.display_name, code, minutes }, locale),
    });
  }
}
