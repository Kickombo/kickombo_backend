import { en } from "./locales/en";

export const SUPPORTED_LOCALES = ["en"] as const;
export type Locale = (typeof SUPPORTED_LOCALES)[number];
export const DEFAULT_LOCALE: Locale = "en";

type Source = typeof en;

// Same categories and keys as English, any wording. A new locale is
// `export const fr: Catalogue = { ... }` and the compiler lists what's missing.
export type Catalogue = { [C in keyof Source]: { [K in keyof Source[C]]: string } };

export type MessageCategory = keyof Source;

// "error.USER_NOT_FOUND", "success.USER_REGISTERED", "log.SERVER_LISTENING", ...
export type MessageKey = {
  [C in MessageCategory]: `${C}.${Extract<keyof Source[C], string>}`;
}[MessageCategory];

export type MessageParams = Record<string, string | number>;
