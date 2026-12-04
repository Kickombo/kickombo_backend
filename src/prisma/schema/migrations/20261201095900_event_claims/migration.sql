-- Once-only event work claimed by the first process (backend plan 0012, finding 8)
-- CreateTable
CREATE TABLE "event_claims" (
    "event_id" TEXT NOT NULL,
    "handler" TEXT NOT NULL,
    "claimed_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "event_claims_pkey" PRIMARY KEY ("event_id","handler")
);

-- CreateIndex
CREATE INDEX "event_claims_claimed_at_idx" ON "event_claims"("claimed_at");
