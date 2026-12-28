import { Logger } from "pino";
import { t } from "@/messages";
import { Mailer } from "./Mailer";
import { MailEnv } from "./MailerFactory";

/** At start-up, signs in to the mail server once and logs whether email can go out. Never stops the server */
export class MailHealth {
  static async report(mailer: Mailer, env: MailEnv, log: Pick<Logger, "info" | "error">): Promise<boolean> {
    if (env.MAIL_DRIVER === "log") return true;
    const where = { host: env.EMAIL_HOST ?? "", user: env.EMAIL_USER ?? "" };
    try {
      await mailer.verify();
      log.info(t("log.MAIL_READY", where));
      return true;
    } catch (err) {
      log.error({ err }, t("log.MAIL_UNREACHABLE", where));
      return false;
    }
  }
}
