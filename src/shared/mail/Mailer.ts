export interface MailMessage {
  to: string;
  subject: string;
  text: string;
  /** The HTML version; mail apps that can't show it show `text` */
  html?: string;
}

/** Sends email. Any module may use it; the adapter decides how (SMTP, a provider API, the log) */
export interface Mailer {
  send(message: MailMessage): Promise<void>;
  /** Checks the connection and sign-in without sending anything; throws when they fail */
  verify(): Promise<void>;
}
