import "dotenv/config";
import { Env } from "@/interfaces";
import { t } from "@/messages";
import { MAIL_DRIVERS, MailDriver } from "@/shared/mail";
import { APP_ENVS, AppEnv } from "./appEnvironment";

// Fails at start-up, not on the first request, when a required variable is missing
const required = (name: string): string => {
  const value = process.env[name];
  if (!value) throw new Error(t("log.CONFIG_MISSING", { name }));
  return value;
};

// Unset: production when NODE_ENV says so (never reveals codes by accident), else local
const appEnv = (value: string | undefined): AppEnv => {
  if (!value) return process.env.NODE_ENV === "production" ? "production" : "local";
  if (!APP_ENVS.includes(value as AppEnv)) throw new Error(t("log.CONFIG_INVALID", { name: "APP_ENV", allowed: APP_ENVS.join(", ") }));
  return value as AppEnv;
};

const mailDriver = (value: string | undefined): MailDriver => {
  if (!value) return process.env.NODE_ENV === "production" ? "smtp" : "log";
  if (!MAIL_DRIVERS.includes(value as MailDriver)) throw new Error(t("log.CONFIG_INVALID", { name: "MAIL_DRIVER", allowed: MAIL_DRIVERS.join(", ") }));
  return value as MailDriver;
};

const TEAM_PROVIDERS: Env["TEAM_PROVIDER"][] = ["none", "api-football"];
const teamProvider = (value: string | undefined): Env["TEAM_PROVIDER"] => {
  const found = TEAM_PROVIDERS.find((provider) => provider === (value || "none"));
  if (!found) throw new Error(t("log.CONFIG_INVALID", { name: "TEAM_PROVIDER", allowed: TEAM_PROVIDERS.join(", ") }));
  return found;
};

export const env: Env = {
  PORT: process.env.PORT || 3000,
  NODE_ENV: process.env.NODE_ENV || "development",
  // local | staging | production: what this deployment allows (config/appEnvironment.ts)
  APP_ENV: appEnv(process.env.APP_ENV),
  DATABASE_URL: process.env.DATABASE_URL,
  JWT_ACCESS_TOKEN_SECRET: required("JWT_ACCESS_TOKEN_SECRET"),
  // Password hashing work factor; 12 in production, lower only in tests
  BCRYPT_COST: Number(process.env.BCRYPT_COST) || 12,
  // Run the match sync inside the API (development); otherwise run `npm run worker:matches`
  MATCH_SYNC_IN_PROCESS: process.env.MATCH_SYNC_IN_PROCESS === "true",
  // On unless switched off: removes files nothing uses, one server at a time per file (plan 0011)
  MEDIA_CLEANUP_IN_PROCESS: process.env.MEDIA_CLEANUP_IN_PROCESS !== "false",
  // Events cross processes (API and worker) through Postgres; tests use one process
  // How many proxies sit in front of the API (e.g. 1 behind the host's load balancer), so rate limits see each visitor's own address
  TRUST_PROXY: Number(process.env.TRUST_PROXY) || 0,
  // Swagger at /api/docs, and the GraphQL explorer and schema at /api/graphql: on outside production unless set
  API_DOCS: process.env.API_DOCS ? process.env.API_DOCS === "true" : process.env.NODE_ENV !== "production",
  EVENT_BUS: process.env.EVENT_BUS === "memory" ? "memory" : "postgres",
  MATCH_PROVIDER: process.env.MATCH_PROVIDER === "api-football" ? "api-football" : "demo",
  TEAM_PROVIDER: teamProvider(process.env.TEAM_PROVIDER),
  API_FOOTBALL_KEY: process.env.API_FOOTBALL_KEY || "",
  API_FOOTBALL_BASE_URL: process.env.API_FOOTBALL_BASE_URL || "https://v3.football.api-sports.io",
  PUBLIC_API_URL: process.env.PUBLIC_API_URL || `http://localhost:${process.env.PORT || 5500}`,
  MEDIA_STORAGE: process.env.MEDIA_STORAGE === "s3" ? "s3" : "local",
  MEDIA_LOCAL_DIR: process.env.MEDIA_LOCAL_DIR || "uploads",
  S3_BUCKET: process.env.S3_BUCKET || "",
  S3_REGION: process.env.S3_REGION || "auto",
  S3_ENDPOINT: process.env.S3_ENDPOINT || "",
  S3_ACCESS_KEY_ID: process.env.S3_ACCESS_KEY_ID || "",
  S3_SECRET_ACCESS_KEY: process.env.S3_SECRET_ACCESS_KEY || "",
  MEDIA_PUBLIC_URL: process.env.MEDIA_PUBLIC_URL || "",
  TWILIO_ACCOUNT_SID: process.env.TWILIO_ACCOUNT_SID || "",
  TWILIO_AUTH_TOKEN: process.env.TWILIO_AUTH_TOKEN || "",
  TWILIO_PHONE_NUMBER: process.env.TWILIO_PHONE_NUMBER || "",
  MASTER_CODE: process.env.MASTER_CODE || "",
  // "log" writes emails to the server log; "smtp" and "brevo" send them. Unset: smtp in production, log elsewhere
  MAIL_DRIVER: mailDriver(process.env.MAIL_DRIVER),
  EMAIL_FROM: process.env.EMAIL_FROM || "",
  EMAIL_HOST: process.env.EMAIL_HOST || "",
  EMAIL_PORT: process.env.EMAIL_PORT || 587,
  EMAIL_USER: process.env.EMAIL_USER || "",
  EMAIL_PASS: process.env.EMAIL_PASS || "",
  // For MAIL_DRIVER brevo: an API key from Brevo (SMTP & API > API keys)
  BREVO_API_KEY: process.env.BREVO_API_KEY || "",
  // Every mail driver gives up after this long, so a request never hangs on a mail server
  EMAIL_TIMEOUT_SECONDS: Number(process.env.EMAIL_TIMEOUT_SECONDS) || 10,
};
