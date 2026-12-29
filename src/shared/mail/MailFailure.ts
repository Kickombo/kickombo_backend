import { t } from "@/messages";

/**
 * Why an email didn't go out, in words a client or an operator can act on:
 * - UNREACHABLE:      the mail server never answered (timeout, refused, blocked port, DNS)
 * - SIGN_IN_REJECTED: it answered but refused the sign-in (EMAIL_USER/EMAIL_PASS or BREVO_API_KEY)
 * - FAILED:           signed in, but the message was refused or something else went wrong
 */
export type MailFailureReason = "UNREACHABLE" | "SIGN_IN_REJECTED" | "FAILED";

/** Thrown by a Mailer when sending or checking fails; `cause` keeps the provider's own error */
export class MailFailure extends Error {
  constructor(readonly reason: MailFailureReason, options: { cause?: unknown } = {}) {
    super(t("log.MAIL_NOT_SENT_BECAUSE", { reason }), options);
    this.name = "MailFailure";
  }

  /** Any error as a MailFailure; ones that aren't already are FAILED */
  static from(error: unknown): MailFailure {
    return error instanceof MailFailure ? error : new MailFailure("FAILED", { cause: error });
  }
}
