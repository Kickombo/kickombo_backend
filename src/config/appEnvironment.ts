/**
 * Which deployment this server is, picked by APP_ENV:
 * - "local":      a developer's machine (and tests)
 * - "staging":    the shared test server; not for real users
 * - "production": live, real users
 * Unset: "production" when NODE_ENV is production (the safe choice), else "local".
 * What each one allows is in ENVIRONMENT_RULES; change behaviour there, not with ifs in the code.
 */
export type AppEnv = "local" | "staging" | "production";
export const APP_ENVS: readonly AppEnv[] = ["local", "staging", "production"];

export interface EnvironmentRules {
  /**
   * Put one-time codes (email verification, password reset) in the API response as well as the email,
   * so testers can carry on when email doesn't arrive. Never in production: whoever holds the code owns the account.
   */
  revealCodes: boolean;
}

export const ENVIRONMENT_RULES: Record<AppEnv, EnvironmentRules> = {
  local: { revealCodes: true },
  staging: { revealCodes: true },
  production: { revealCodes: false },
};
