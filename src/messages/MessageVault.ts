import { en } from "./locales/en";
import { Catalogue, DEFAULT_LOCALE, Locale, MessageKey, MessageParams, SUPPORTED_LOCALES } from "./types";

/**
 * The single source of every user-facing and log message.
 * `t("error.USER_NOT_FOUND")`, `t("success.USER_REGISTERED", { name }, "en")`.
 * Placeholders are written `{name}` in the catalogues.
 */
export class MessageVault {
  constructor(private catalogues: Record<Locale, Catalogue>) {}

  t(key: MessageKey, params: MessageParams = {}, locale: Locale = DEFAULT_LOCALE): string {
    const [category, name] = key.split(".") as [keyof Catalogue, string];
    const template =
      (this.catalogues[locale][category] as Record<string, string>)[name] ??
      (this.catalogues[DEFAULT_LOCALE][category] as Record<string, string>)[name];

    return template.replace(/\{(\w+)\}/g, (match, param: string) =>
      param in params ? String(params[param]) : match
    );
  }

  /**
   * Best supported locale for an Accept-Language header ("fr-CA,fr;q=0.9,en;q=0.8")
   */
  resolveLocale(acceptLanguage?: string | null): Locale {
    const requested = (acceptLanguage ?? "")
      .split(",")
      .map((part) => part.split(";")[0].trim().toLowerCase().split("-")[0]);

    return (requested.find((lang) => (SUPPORTED_LOCALES as readonly string[]).includes(lang)) ??
      DEFAULT_LOCALE) as Locale;
  }
}

export const messages = new MessageVault({ en });
export const t = messages.t.bind(messages);
