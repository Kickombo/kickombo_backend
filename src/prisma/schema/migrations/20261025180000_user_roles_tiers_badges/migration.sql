-- Role becomes permissions only (ADMIN, MODERATOR, USER). The paid plan and
-- the verified badge move to their own fields. Hand-written so no data is lost:
-- the generated version would drop is_verified and fail on VERIFIED rows.

-- CreateEnum
CREATE TYPE "Tier" AS ENUM ('REGULAR', 'PREMIUM');

-- CreateEnum
CREATE TYPE "Verification" AS ENUM ('ANALYST', 'JOURNALIST', 'SCOUT', 'CLUB', 'PLAYER');

-- AlterTable: new plan and badge fields
ALTER TABLE "users" ADD COLUMN     "tier" "Tier" NOT NULL DEFAULT 'REGULAR',
ADD COLUMN     "premium_until" TIMESTAMP(3),
ADD COLUMN     "verification" "Verification",
ADD COLUMN     "verified_at" TIMESTAMP(3);

-- Keep every email confirmation: rename, don't drop and re-add
ALTER TABLE "users" RENAME COLUMN "is_verified" TO "email_verified";

-- The old VERIFIED role was the verified badge: carry it over as an analyst badge
UPDATE "users" SET "verification" = 'ANALYST', "verified_at" = CURRENT_TIMESTAMP WHERE "role" = 'VERIFIED';

-- AlterEnum: VERIFIED and REGULAR users become USER; ADMIN stays ADMIN
BEGIN;
CREATE TYPE "Role_new" AS ENUM ('ADMIN', 'MODERATOR', 'USER');
ALTER TABLE "users" ALTER COLUMN "role" DROP DEFAULT;
ALTER TABLE "users" ALTER COLUMN "role" TYPE "Role_new"
  USING (CASE WHEN "role"::text = 'ADMIN' THEN 'ADMIN' ELSE 'USER' END)::"Role_new";
ALTER TYPE "Role" RENAME TO "Role_old";
ALTER TYPE "Role_new" RENAME TO "Role";
DROP TYPE "Role_old";
ALTER TABLE "users" ALTER COLUMN "role" SET DEFAULT 'USER';
COMMIT;

-- CreateIndex
CREATE INDEX "users_verification_idx" ON "users"("verification");
