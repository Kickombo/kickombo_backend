export interface AccountsConfig {
  accessTokenTtlSeconds: number;
  refreshTokenTtlDays: number;
}

export const DEFAULT_ACCOUNTS_CONFIG: AccountsConfig = {
  accessTokenTtlSeconds: 15 * 60,
  refreshTokenTtlDays: 30,
};
