import { AsyncLocalStorage } from "async_hooks";
import { NextFunction, Request, Response } from "express";
import { DEFAULT_LOCALE, Locale, messages } from "@/messages";

const storage = new AsyncLocalStorage<Locale>();

/**
 * Resolves the caller's locale from Accept-Language once per request and
 * makes it available to everything that runs for that request, including
 * code that never sees `req` (the GraphQL error formatter).
 */
export const localeMiddleware = (req: Request, _res: Response, next: NextFunction) => {
  const locale = messages.resolveLocale(req.headers["accept-language"]);
  req.locale = locale;
  storage.run(locale, next);
};

export const currentLocale = (): Locale => storage.getStore() ?? DEFAULT_LOCALE;
