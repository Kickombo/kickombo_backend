import "dotenv/config";
import { Env } from "@/interfaces";
import { t } from "@/messages";

// Fails at start-up, not on the first request, when a required variable is missing
const required = (name: string): string => {
  const value = process.env[name];
  if (!value) throw new Error(t("log.CONFIG_MISSING", { name }));
  return value;
};

export const env: Env = {
  PORT: process.env.PORT || 3000,
  NODE_ENV: process.env.NODE_ENV || "development",
  DATABASE_URL: process.env.DATABASE_URL,
  JWT_ACCESS_TOKEN_SECRET: required("JWT_ACCESS_TOKEN_SECRET"),
  TWILIO_ACCOUNT_SID: process.env.TWILIO_ACCOUNT_SID || "",
  TWILIO_AUTH_TOKEN: process.env.TWILIO_AUTH_TOKEN || "",
  TWILIO_PHONE_NUMBER: process.env.TWILIO_PHONE_NUMBER || "",
  MASTER_CODE: process.env.MASTER_CODE || "",
  EMAIL_FROM: process.env.EMAIL_FROM || "",
  EMAIL_HOST: process.env.EMAIL_HOST || "",
  EMAIL_PORT: process.env.EMAIL_PORT || 587,
  EMAIL_USER: process.env.EMAIL_USER || "",
  EMAIL_PASS: process.env.EMAIL_PASS || "",
};
