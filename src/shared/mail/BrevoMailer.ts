import { t } from "@/messages";
import { MailAddress } from "./MailAddress";
import { MailFailure } from "./MailFailure";
import { MailMessage, Mailer } from "./Mailer";

export interface BrevoSettings {
  apiKey: string;
  /** "Kickombo <kickombodev@gmail.com>"; the address must be a verified sender in Brevo */
  from: string;
  timeoutMs: number;
  baseUrl?: string;
}

type Fetch = typeof fetch;

/**
 * Sends through Brevo's HTTPS API (port 443), for hosts that block SMTP ports,
 * like Render's free tier. Free Brevo plans allow about 300 emails a day.
 */
export class BrevoMailer implements Mailer {
  private baseUrl: string;

  constructor(private settings: BrevoSettings, private http: Fetch = fetch) {
    this.baseUrl = settings.baseUrl ?? "https://api.brevo.com/v3";
  }

  async send(message: MailMessage): Promise<void> {
    await this.call("/smtp/email", {
      method: "POST",
      body: JSON.stringify({
        sender: MailAddress.parse(this.settings.from),
        to: [{ email: message.to }],
        subject: message.subject,
        textContent: message.text,
        ...(message.html && { htmlContent: message.html }),
      }),
    });
  }

  /** Reads the account: proves the API answers and the key works, without sending anything */
  async verify(): Promise<void> {
    await this.call("/account", { method: "GET" });
  }

  private async call(path: string, init: RequestInit): Promise<void> {
    let response: Response;
    try {
      response = await this.http(`${this.baseUrl}${path}`, {
        ...init,
        headers: { "api-key": this.settings.apiKey, "content-type": "application/json", accept: "application/json" },
        signal: AbortSignal.timeout(this.settings.timeoutMs),
      });
    } catch (error) {
      throw new MailFailure("UNREACHABLE", { cause: error });
    }
    if (response.ok) return;

    const cause = new Error(t("log.MAIL_PROVIDER_ANSWERED", { provider: "Brevo", status: response.status, body: await response.text().catch(() => "") }));
    throw new MailFailure(response.status === 401 || response.status === 403 ? "SIGN_IN_REJECTED" : "FAILED", { cause });
  }
}
