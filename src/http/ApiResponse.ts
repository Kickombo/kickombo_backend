import { Request, Response } from "express";
import { AppError } from "@/errors";
import { env } from "@/config";
import { MessageKey, MessageParams, t } from "@/messages";

// Keys a successful response may carry
export type SuccessKey = Extract<MessageKey, `success.${string}` | `update.${string}` | `info.${string}`>;

/**
 * Builds every REST response in one shape:
 *   success: { success: true,  code, message, data }
 *   error:   { success: false, code, message, details? }
 * `code` is stable for clients; `message` is in the caller's locale.
 */
export class ApiResponse {
  static ok(
    req: Request,
    res: Response,
    key: SuccessKey,
    data?: unknown,
    options: { params?: MessageParams; status?: number } = {}
  ) {
    return res.status(options.status ?? 200).json({
      success: true,
      code: key.split(".")[1],
      message: t(key, options.params, req.locale),
      data: data ?? null,
    });
  }

  static error(req: Request, res: Response, error: AppError) {
    return res.status(error.status).json({
      success: false,
      code: error.code,
      message: t(`error.${error.code}`, error.params, req.locale),
      ...(error.details !== undefined && { details: error.details }),
      ...(env.NODE_ENV !== "production" && error.isUnexpected && { stack: error.stack }),
    });
  }
}
