-- Rate limit counters shared by every server (safety S6, S7)
CREATE TABLE "rate_limit_counters" (
    "key" TEXT NOT NULL,
    "window_start" TIMESTAMP(3) NOT NULL,
    "hits" INTEGER NOT NULL DEFAULT 0,

    CONSTRAINT "rate_limit_counters_pkey" PRIMARY KEY ("key","window_start")
);

CREATE INDEX "rate_limit_counters_window_start_idx" ON "rate_limit_counters"("window_start");
