import { AuthUser } from "@/interfaces";
import { Locale } from "@/messages";

declare global {
  namespace Express {
    interface Request {
      user?: AuthUser;
      sessionId?: string; // the session the access token belongs to
      locale?: Locale;
    }
  }
}

export {};
