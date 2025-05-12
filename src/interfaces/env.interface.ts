export interface Env {
  PORT: number | string | undefined;
  NODE_ENV:
    | "development"
    | "production"
    | "test"
    | "staging"
    | string
    | undefined;
  DATABASE_URL: string | undefined;
  JWT_ACCESS_TOKEN_SECRET: string | undefined;
  JWT_REFRESH_TOKEN_SECRET: string | undefined;
  TWILIO_ACCOUNT_SID: string | undefined;
  TWILIO_AUTH_TOKEN: string | undefined;
  TWILIO_PHONE_NUMBER: string | undefined;
  MASTER_CODE: string | undefined;
  EMAIL_FROM: string | undefined;
  EMAIL_HOST: string | undefined;
  EMAIL_PORT: number | string | undefined;
  EMAIL_USER: string | undefined;
  EMAIL_PASS: string | undefined;
}
