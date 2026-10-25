-- AlterTable
ALTER TABLE "users" ADD COLUMN     "prediction_points" INTEGER NOT NULL DEFAULT 0,
ALTER COLUMN "credibility_score" SET DEFAULT 40;

-- CreateIndex
CREATE INDEX "users_prediction_points_idx" ON "users"("prediction_points");
