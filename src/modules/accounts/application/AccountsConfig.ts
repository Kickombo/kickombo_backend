export interface AccountsConfig {
  accessTokenTtlSeconds: number;
  refreshTokenTtlDays: number;
  codeTtlMinutes: number;
  codeMaxAttempts: number; // wrong guesses before a code dies
  codeResendSeconds: number; // minimum gap between two codes for the same purpose
}

export const DEFAULT_ACCOUNTS_CONFIG: AccountsConfig = {
  accessTokenTtlSeconds: 15 * 60,
  refreshTokenTtlDays: 30,
  codeTtlMinutes: 15,
  codeMaxAttempts: 5,
  codeResendSeconds: 60,
};
