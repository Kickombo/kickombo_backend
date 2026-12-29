import nodemailer, { Transporter } from "nodemailer";
import { MailMessage, Mailer } from "./Mailer";
import { SmtpErrors } from "./SmtpErrors";

export interface SmtpSettings {
  from: string;
  host: string;
  port: number;
  user: string;
  pass: string;
  /** How long to wait for the server before giving up (nodemailer's own default is 2 minutes) */
  timeoutMs: number;
}

/** Sends through any SMTP server (Gmail, Mailgun, SES, Brevo...). Port 465 uses TLS from the start; others upgrade with STARTTLS */
export class SmtpMailer implements Mailer {
  private transport: Transporter;

  constructor(private settings: SmtpSettings) {
    this.transport = nodemailer.createTransport({
      // Keeps one signed-in connection and reuses it, instead of a new connection (and sign-in) per email
      pool: true,
      maxConnections: 2,
      host: settings.host,
      port: settings.port,
      secure: settings.port === 465,
      auth: { user: settings.user, pass: settings.pass },
      connectionTimeout: settings.timeoutMs,
      greetingTimeout: settings.timeoutMs,
      socketTimeout: settings.timeoutMs,
    });
  }

  async send(message: MailMessage): Promise<void> {
    try {
      await this.transport.sendMail({ from: this.settings.from, ...message });
    } catch (error) {
      throw SmtpErrors.classify(error);
    }
  }

  async verify(): Promise<void> {
    try {
      await this.transport.verify();
    } catch (error) {
      throw SmtpErrors.classify(error);
    }
  }
}
