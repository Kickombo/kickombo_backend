-- Media rows outlive their account or kick (links emptied) so the clean-up job can remove the files (plan 0011, C3)
-- DropForeignKey
ALTER TABLE "media" DROP CONSTRAINT "media_kick_id_fkey";

-- DropForeignKey
ALTER TABLE "media" DROP CONSTRAINT "media_uploader_id_fkey";

-- AlterTable
ALTER TABLE "media" ALTER COLUMN "uploader_id" DROP NOT NULL;

-- AddForeignKey
ALTER TABLE "media" ADD CONSTRAINT "media_uploader_id_fkey" FOREIGN KEY ("uploader_id") REFERENCES "users"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "media" ADD CONSTRAINT "media_kick_id_fkey" FOREIGN KEY ("kick_id") REFERENCES "kicks"("id") ON DELETE SET NULL ON UPDATE CASCADE;

