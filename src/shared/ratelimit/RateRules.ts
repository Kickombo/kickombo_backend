import { intSetting, Setting } from "@/shared/settings";

export type RateAction = "login" | "signup" | "password_reset" | "kick" | "reaction" | "follow" | "report" | "views";

export interface RateRule {
  max: Setting<number>;
  windowSeconds: Setting<number>;
}

const rule = (action: RateAction, max: number, windowSeconds: number, what: string): RateRule => ({
  max: intSetting(`rate_limits.${action}.max`, max, `Most ${what} allowed in one window`, { min: 1, max: 100_000 }),
  windowSeconds: intSetting(`rate_limits.${action}.window_seconds`, windowSeconds, `Length of the ${what} window, in seconds`, { min: 1, max: 604_800 }),
});

/** Every limit, all settings (decision S6) */
export const RATE_RULES: Record<RateAction, RateRule> = {
  login: rule("login", 10, 15 * 60, "sign-in attempts per address"),
  signup: rule("signup", 5, 60 * 60, "sign-ups per address"),
  password_reset: rule("password_reset", 5, 60 * 60, "password reset requests per address"),
  kick: rule("kick", 30, 60 * 60, "kicks and replies per person"),
  reaction: rule("reaction", 300, 60 * 60, "reactions per person"),
  follow: rule("follow", 100, 60 * 60, "follows per person"),
  report: rule("report", 20, 24 * 60 * 60, "reports per person"),
  views: rule("views", 240, 60 * 60, "view batches per person"),
};

export const RATE_LIMIT_SETTINGS = Object.values(RATE_RULES).flatMap((r) => [r.max, r.windowSeconds]);
