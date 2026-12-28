import { MailMessage, Mailer } from "@/shared/mail";

/** Test mailer: keeps every email so tests can read codes out of them */
export class MailCatcher implements Mailer {
  readonly sent: MailMessage[] = [];

  async send(message: MailMessage): Promise<void> {
    this.sent.push(message);
  }

  async verify(): Promise<void> {}

  lastTo(to: string): MailMessage | undefined {
    return [...this.sent].reverse().find((message) => message.to === to);
  }

  /** The 6-digit code in the last email to `to` */
  codeFor(to: string): string {
    const code = this.lastTo(to)?.text.match(/\b\d{6}\b/)?.[0];
    if (!code) throw new Error(`no code mailed to ${to}`);
    return code;
  }

  clear(): void {
    this.sent.length = 0;
  }
}
