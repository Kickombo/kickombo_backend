import { Logger } from "pino";
import { t } from "@/messages";
import { BrevoMailer } from "./BrevoMailer";
import { LogMailer } from "./LogMailer";
import { Mailer } from "./Mailer";
import { SmtpMailer } from "./SmtpMailer";

/**
 * How email goes out, picked by MAIL_DRIVER:
 * - "log":   written to the server log, nothing sent (development; codes are read from the log)
 * - "smtp":  sent through the SMTP server in EMAIL_HOST/PORT/USER/PASS (Gmail with an app password, Mailgun, SES...)
 * - "brevo": sent through Brevo's HTTPS API with BREVO_API_KEY, for hosts that block SMTP ports (Render's free tier)
 * Every driver gives up after EMAIL_TIMEOUT_SECONDS. A new provider is one Mailer class plus one entry in DRIVERS.
 */
export type MailDriver = "log" | "smtp" | "brevo";
export const MAIL_DRIVERS: readonly MailDriver[] = ["log", "smtp", "brevo"];

export interface MailEnv {
  MAIL_DRIVER: MailDriver;
  EMAIL_FROM?: string;
  EMAIL_HOST?: string;
  EMAIL_PORT?: number | string;
  EMAIL_USER?: string;
  EMAIL_PASS?: string;
  BREVO_API_KEY?: string;
  EMAIL_TIMEOUT_SECONDS?: number;
}

type Log = Pick<Logger, "info">;
type Setting = "EMAIL_FROM" | "EMAIL_HOST" | "EMAIL_USER" | "EMAIL_PASS" | "BREVO_API_KEY";

// Fails at start-up, not on the first email, when the chosen driver lacks a setting
const needed = (env: MailEnv, name: Setting): string => {
  const value = env[name];
  if (!value) throw new Error(t("log.CONFIG_MISSING", { name }));
  return value;
};

const timeoutMs = (env: MailEnv) => (env.EMAIL_TIMEOUT_SECONDS || 10) * 1000;

const DRIVERS: Record<MailDriver, (env: MailEnv, log: Log) => Mailer> = {
  log: (_env, log) => new LogMailer(log),
  smtp: (env) =>
    new SmtpMailer({
      from: needed(env, "EMAIL_FROM"),
      host: needed(env, "EMAIL_HOST"),
      port: Number(env.EMAIL_PORT ?? 587),
      user: needed(env, "EMAIL_USER"),
      pass: needed(env, "EMAIL_PASS"),
      timeoutMs: timeoutMs(env),
    }),
  brevo: (env) => new BrevoMailer({ apiKey: needed(env, "BREVO_API_KEY"), from: needed(env, "EMAIL_FROM"), timeoutMs: timeoutMs(env) }),
};

/** Where each driver sends from, for log lines */
export const mailServer = (env: MailEnv): string =>
  env.MAIL_DRIVER === "brevo" ? "api.brevo.com" : env.MAIL_DRIVER === "smtp" ? `${env.EMAIL_HOST}:${env.EMAIL_PORT ?? 587}` : "the log";

export class MailerFactory {
  static create(env: MailEnv, log: Log): Mailer {
    return DRIVERS[env.MAIL_DRIVER](env, log);
  }
}
