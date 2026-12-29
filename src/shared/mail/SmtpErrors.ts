import { MailFailure, MailFailureReason } from "./MailFailure";

// Nodemailer error codes for "the server never answered" (see nodemailer's smtp-connection)
const UNREACHABLE = new Set(["ETIMEDOUT", "ECONNECTION", "ESOCKET", "EDNS", "ECONNREFUSED", "ENOTFOUND", "EHOSTUNREACH", "ENETUNREACH"]);

/** Turns a nodemailer error into a MailFailure with the reason it failed */
export class SmtpErrors {
  static classify(error: unknown): MailFailure {
    const code = (error as { code?: string } | null)?.code ?? "";
    const reason: MailFailureReason = UNREACHABLE.has(code) ? "UNREACHABLE" : code === "EAUTH" ? "SIGN_IN_REJECTED" : "FAILED";
    return new MailFailure(reason, { cause: error });
  }
}
