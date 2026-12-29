import type { AppEnv } from "@/config/appEnvironment";
import type { MailDriver } from "@/shared/mail";

export interface Env {
  PORT: number | string | undefined;
  NODE_ENV:
    | "development"
    | "production"
    | "test"
    | "staging"
    | string
    | undefined;
  APP_ENV: AppEnv;
  DATABASE_URL: string | undefined;
  JWT_ACCESS_TOKEN_SECRET: string;
  BCRYPT_COST: number;
  MATCH_SYNC_IN_PROCESS: boolean;
  MEDIA_CLEANUP_IN_PROCESS: boolean;
  TRUST_PROXY: number;
  API_DOCS: boolean;
  EVENT_BUS: "postgres" | "memory";
  MATCH_PROVIDER: "demo" | "api-football";
  TEAM_PROVIDER: "none" | "api-football";
  API_FOOTBALL_KEY: string;
  API_FOOTBALL_BASE_URL: string;
  PUBLIC_API_URL: string;
  MEDIA_STORAGE: "local" | "s3";
  MEDIA_LOCAL_DIR: string;
  S3_BUCKET: string;
  S3_REGION: string;
  S3_ENDPOINT: string;
  S3_ACCESS_KEY_ID: string;
  S3_SECRET_ACCESS_KEY: string;
  MEDIA_PUBLIC_URL: string;
  TWILIO_ACCOUNT_SID: string | undefined;
  TWILIO_AUTH_TOKEN: string | undefined;
  TWILIO_PHONE_NUMBER: string | undefined;
  MASTER_CODE: string | undefined;
  MAIL_DRIVER: MailDriver;
  EMAIL_FROM: string | undefined;
  EMAIL_HOST: string | undefined;
  EMAIL_PORT: number | string | undefined;
  EMAIL_USER: string | undefined;
  EMAIL_PASS: string | undefined;
  BREVO_API_KEY: string;
  EMAIL_TIMEOUT_SECONDS: number;
}
