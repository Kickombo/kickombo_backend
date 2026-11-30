-- View counts (plan 0010): the total on each kick, and who saw it on which day
-- AlterTable
ALTER TABLE "kicks" ADD COLUMN     "view_count" INTEGER NOT NULL DEFAULT 0;

-- CreateTable
CREATE TABLE "kick_views" (
    "kick_id" TEXT NOT NULL,
    "viewer_id" TEXT NOT NULL,
    "day" DATE NOT NULL,

    CONSTRAINT "kick_views_pkey" PRIMARY KEY ("kick_id","viewer_id","day")
);

-- CreateIndex
CREATE INDEX "kick_views_day_idx" ON "kick_views"("day");

-- AddForeignKey
ALTER TABLE "kick_views" ADD CONSTRAINT "kick_views_kick_id_fkey" FOREIGN KEY ("kick_id") REFERENCES "kicks"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "kick_views" ADD CONSTRAINT "kick_views_viewer_id_fkey" FOREIGN KEY ("viewer_id") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;

