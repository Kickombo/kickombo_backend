-- Accounts suspended by moderation (safety S4)
ALTER TABLE "users" ADD COLUMN "suspended_at" TIMESTAMP(3);
