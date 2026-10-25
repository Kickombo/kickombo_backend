import { t, MessageParams } from "@/messages";
import { ErrorCode } from "./ErrorCode";
import { ERROR_STATUS } from "./error-catalogue";

export interface AppErrorOptions {
  params?: MessageParams; // fills placeholders in the message
  details?: unknown; // safe to send to the client, e.g. field errors
  cause?: unknown; // the original error, for logs only
}

/**
 * The only error type the app throws on purpose: `throw new AppError(ErrorCode.USER_NOT_FOUND)`.
 * The message is resolved from the vault in the caller's locale when the response is built;
 * `message` here is the default-locale text, for logs.
 */
export class AppError extends Error {
  readonly status: number;
  readonly params: MessageParams;
  readonly details?: unknown;

  constructor(readonly code: ErrorCode, options: AppErrorOptions = {}) {
    super(t(`error.${code}`, options.params), { cause: options.cause });
    this.name = "AppError";
    this.status = ERROR_STATUS[code];
    this.params = options.params ?? {};
    this.details = options.details;
  }

  get isUnexpected(): boolean {
    return this.code === ErrorCode.INTERNAL_ERROR;
  }
}
