import { Logger } from "pino";
import { t } from "@/messages";
import { MailMessage, Mailer } from "./Mailer";

/** Development: writes the email to the log instead of sending it, so codes are visible locally */
export class LogMailer implements Mailer {
  constructor(private log: Pick<Logger, "info">) {}

  async send(message: MailMessage): Promise<void> {
    this.log.info({ mail: message }, t("log.MAIL_LOGGED", { to: message.to, subject: message.subject }));
  }

  async verify(): Promise<void> {}
}
