/** Facts about the caller that use cases may record, whatever the transport */
import { Locale } from "@/messages";

export interface RequestContext {
  userAgent: string | null;
  locale: Locale; // language for anything sent to the user (emails)
}
