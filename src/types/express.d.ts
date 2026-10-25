import { AuthUser } from "@/interfaces";
import { Locale } from "@/messages";

declare global {
  namespace Express {
    interface Request {
      user?: AuthUser;
      locale?: Locale;
    }
  }
}

export {};
