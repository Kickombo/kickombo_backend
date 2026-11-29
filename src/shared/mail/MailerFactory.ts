import { Logger } from "pino";
import { LogMailer } from "./LogMailer";
import { Mailer } from "./Mailer";
import { SmtpMailer } from "./SmtpMailer";

export interface MailEnv {
  EMAIL_FROM?: string;
  EMAIL_HOST?: string;
  EMAIL_PORT?: number | string;
  EMAIL_USER?: string;
  EMAIL_PASS?: string;
}

// .env.example placeholders count as "not configured"
const PLACEHOLDER_HOST = "smtp.example.com";

/** SMTP when it is configured, else the log (development) */
export class MailerFactory {
  static create(env: MailEnv, log: Pick<Logger, "info">): Mailer {
    const configured = env.EMAIL_HOST && env.EMAIL_HOST !== PLACEHOLDER_HOST && env.EMAIL_FROM;
    if (!configured) return new LogMailer(log);
    return new SmtpMailer({
      from: env.EMAIL_FROM!,
      host: env.EMAIL_HOST!,
      port: Number(env.EMAIL_PORT ?? 587),
      user: env.EMAIL_USER ?? "",
      pass: env.EMAIL_PASS ?? "",
    });
  }
}
