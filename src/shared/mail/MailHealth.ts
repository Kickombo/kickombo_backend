import { Logger } from "pino";
import { MessageKey, t } from "@/messages";
import { MailFailure, MailFailureReason } from "./MailFailure";
import { Mailer } from "./Mailer";
import { MailEnv, mailServer } from "./MailerFactory";

// The log line for each way email can fail, so it points at the right fix
export const MAIL_FAILURE_LOG: Record<MailFailureReason, MessageKey> = {
  UNREACHABLE: "log.MAIL_UNREACHABLE",
  SIGN_IN_REJECTED: "log.MAIL_SIGN_IN_REJECTED",
  FAILED: "log.MAIL_FAILED",
};

/** At start-up, connects to the mail server once and logs whether email can go out. Never stops the server */
export class MailHealth {
  static async report(mailer: Mailer, env: MailEnv, log: Pick<Logger, "info" | "error">): Promise<boolean> {
    if (env.MAIL_DRIVER === "log") return true;
    const where = { server: mailServer(env), driver: env.MAIL_DRIVER };
    try {
      await mailer.verify();
      log.info(t("log.MAIL_READY", where));
      return true;
    } catch (error) {
      const failure = MailFailure.from(error);
      log.error({ err: failure.cause ?? failure }, t(MAIL_FAILURE_LOG[failure.reason], where));
      return false;
    }
  }
}
