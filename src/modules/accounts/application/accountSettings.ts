import { intSetting } from "@/shared/settings";

/** Accounts values an admin can change without a deploy */
export const AccountSettings = {
  accessTokenTtlSeconds: intSetting("accounts.access_token_ttl_seconds", 15 * 60, "How long an access token works, in seconds", { min: 60, max: 24 * 3600 }),
  refreshTokenTtlDays: intSetting("accounts.refresh_token_ttl_days", 30, "How long a device stays signed in without being used, in days", { min: 1, max: 365 }),
  codeTtlMinutes: intSetting("accounts.code_ttl_minutes", 15, "How long an emailed code works, in minutes", { min: 1, max: 24 * 60 }),
  codeMaxAttempts: intSetting("accounts.code_max_attempts", 5, "Wrong guesses before an emailed code stops working", { min: 1, max: 20 }),
  codeResendSeconds: intSetting("accounts.code_resend_seconds", 60, "Minimum wait before another code can be emailed, in seconds", { min: 0, max: 3600 }),
};

export const ACCOUNT_SETTINGS = Object.values(AccountSettings);
