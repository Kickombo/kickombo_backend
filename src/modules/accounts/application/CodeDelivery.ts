import { Logger } from "pino";
import { AppError, ErrorCode } from "@/errors";
import { Locale, t } from "@/messages";
import { MailFailure, MailFailureReason } from "@/shared/mail";
import { Account, CodePurpose } from "../domain";
import { CodeMail } from "./CodeMail";
import { OneTimeCodes } from "./OneTimeCodes";

export interface DeliveryRules {
  /** Also return the code in the response (local and staging; never production) */
  revealCodes: boolean;
  /** The MAIL_DRIVER in use, reported so a failure points at the right setup */
  driver: string;
}

/** What happened to an emailed code; every code-sending response carries it */
export interface CodeDeliveryReport {
  sent: boolean;
  driver: string;
  reason?: MailFailureReason;
  /** Only where revealCodes is on */
  code?: string;
}

/**
 * Issues a one-time code and tries to email it. A failed email never loses the request:
 * the report says what went wrong, and where codes may be revealed it carries the code.
 */
export class CodeDelivery {
  constructor(
    private codes: OneTimeCodes,
    private mail: CodeMail,
    private rules: DeliveryRules,
    private log: Pick<Logger, "error">
  ) {}

  async deliver(account: Account, purpose: CodePurpose, locale: Locale): Promise<CodeDeliveryReport> {
    const code = await this.codes.issue(account.id, purpose);
    const report = await this.send(account, purpose, code, locale);
    return this.rules.revealCodes ? { ...report, code } : report;
  }

  /** EMAIL_NOT_SENT (503) when the email failed and the response has no code to carry on with */
  static ensureUsable(report: CodeDeliveryReport): CodeDeliveryReport {
    if (!report.sent && !report.code) throw new AppError(ErrorCode.EMAIL_NOT_SENT, { details: { delivery: report } });
    return report;
  }

  private async send(account: Account, purpose: CodePurpose, code: string, locale: Locale): Promise<CodeDeliveryReport> {
    const driver = this.rules.driver;
    try {
      await this.mail.send(account, purpose, code, await this.codes.ttlMinutes(), locale);
      return { sent: true, driver };
    } catch (error) {
      const failure = MailFailure.from(error);
      this.log.error({ err: failure.cause ?? failure }, t("log.MAIL_NOT_SENT", { to: account.email, reason: failure.reason }));
      return { sent: false, driver, reason: failure.reason };
    }
  }
}
