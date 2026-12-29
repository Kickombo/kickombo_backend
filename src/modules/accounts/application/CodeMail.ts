import { Locale, t } from "@/messages";
import { EmailTemplate, Mailer } from "@/shared/mail";
import { Account, CodePurpose } from "../domain";

// Message keys for each kind of code email
const WORDING = {
  EMAIL: "VERIFY_EMAIL",
  PASSWORD: "RESET_PASSWORD",
} as const;
type Part = "SUBJECT" | "PREVIEW" | "HEADING" | "INTRO" | "EXPIRY" | "IGNORE";

/** Emails a one-time code in the user's language, in Kickombo's layout (HTML with a plain-text copy) */
export class CodeMail {
  constructor(private mailer: Mailer) {}

  async send(account: Account, purpose: CodePurpose, code: string, minutes: number, locale: Locale): Promise<void> {
    const key = WORDING[purpose];
    const say = (part: Part) => t(`mail.${key}_${part}`, { name: account.display_name, code, minutes }, locale);
    const email = EmailTemplate.render(
      {
        subject: say("SUBJECT"),
        preview: say("PREVIEW"),
        heading: say("HEADING"),
        intro: [say("INTRO")],
        code,
        outro: [say("EXPIRY"), say("IGNORE")],
      },
      locale
    );
    await this.mailer.send({ to: account.email, ...email });
  }
}
