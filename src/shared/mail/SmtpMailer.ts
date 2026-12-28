import nodemailer, { Transporter } from "nodemailer";
import { MailMessage, Mailer } from "./Mailer";

export interface SmtpSettings {
  from: string;
  host: string;
  port: number;
  user: string;
  pass: string;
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
    });
  }

  async send(message: MailMessage): Promise<void> {
    await this.transport.sendMail({ from: this.settings.from, ...message });
  }

  async verify(): Promise<void> {
    await this.transport.verify();
  }
}
