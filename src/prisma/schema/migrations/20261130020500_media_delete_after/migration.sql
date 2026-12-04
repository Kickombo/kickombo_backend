-- When the clean-up job may remove each file (plan 0011, C1)
-- AlterTable
ALTER TABLE "media" ADD COLUMN     "delete_after" TIMESTAMP(3);

-- CreateIndex
CREATE INDEX "media_delete_after_idx" ON "media"("delete_after");


-- Existing files get the same rules as new ones: unfinished uploads after a day, unused ones after a week,
-- a deleted kick's files 30 days after it was deleted; files on live kicks and current avatars and banners are kept
UPDATE "media" SET "delete_after" = "created_at" + interval '1 day' WHERE "status" <> 'READY';
UPDATE "media" m SET "delete_after" = m."created_at" + interval '7 days'
  WHERE m."status" = 'READY' AND m."kick_id" IS NULL
    AND NOT EXISTS (SELECT 1 FROM "profiles" p WHERE p."avatar_url" = m."url" OR p."cover_url" = m."url");
UPDATE "media" m SET "delete_after" = k."deleted_at" + interval '30 days'
  FROM "kicks" k WHERE m."kick_id" = k."id" AND k."deleted_at" IS NOT NULL;
