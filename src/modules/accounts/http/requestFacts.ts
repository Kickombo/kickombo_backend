import { Request } from "express";
import { AppError, ErrorCode } from "@/errors";
import { DEFAULT_LOCALE } from "@/messages";
import { RequestContext } from "../application";

/** Caller facts the use cases may record (device, language) */
export const requestContext = (req: Request): RequestContext => ({
  userAgent: req.get("user-agent") ?? null,
  locale: req.locale ?? DEFAULT_LOCALE,
});

/** The signed-in user and session; only on routes behind the auth guard */
export const signedIn = (req: Request): { userId: string; sessionId: string } => {
  if (!req.user || !req.sessionId) throw new AppError(ErrorCode.AUTH_TOKEN_MISSING);
  return { userId: req.user.id, sessionId: req.sessionId };
};
