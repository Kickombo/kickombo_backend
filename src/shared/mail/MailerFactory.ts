import { Logger } from "pino";
import { t } from "@/messages";
import { LogMailer } from "./LogMailer";
import { Mailer } from "./Mailer";
import { SmtpMailer } from "./SmtpMailer";

/**
 * How email goes out, picked by MAIL_DRIVER:
 * - "log":  written to the server log, nothing sent (development; codes are read from the log)
 * - "smtp": sent through the SMTP server in EMAIL_HOST/PORT/USER/PASS (Gmail with an app password, Mailgun, SES...)
 * A new provider is one Mailer class plus one entry in DRIVERS.
 */
export type MailDriver = "log" | "smtp";
export const MAIL_DRIVERS: readonly MailDriver[] = ["log", "smtp"];

export interface MailEnv {
  MAIL_DRIVER: MailDriver;
  EMAIL_FROM?: string;
  EMAIL_HOST?: string;
  EMAIL_PORT?: number | string;
  EMAIL_USER?: string;
  EMAIL_PASS?: string;
}

type Log = Pick<Logger, "info">;

// Fails at start-up, not on the first email, when the chosen driver lacks a setting
const needed = (env: MailEnv, name: "EMAIL_FROM" | "EMAIL_HOST" | "EMAIL_USER" | "EMAIL_PASS"): string => {
  const value = env[name];
  if (!value) throw new Error(t("log.CONFIG_MISSING", { name }));
  return value;
};

const DRIVERS: Record<MailDriver, (env: MailEnv, log: Log) => Mailer> = {
  log: (_env, log) => new LogMailer(log),
  smtp: (env) =>
    new SmtpMailer({
      from: needed(env, "EMAIL_FROM"),
      host: needed(env, "EMAIL_HOST"),
      port: Number(env.EMAIL_PORT ?? 587),
      user: needed(env, "EMAIL_USER"),
      pass: needed(env, "EMAIL_PASS"),
    }),
};

export class MailerFactory {
  static create(env: MailEnv, log: Log): Mailer {
    return DRIVERS[env.MAIL_DRIVER](env, log);
  }
}
