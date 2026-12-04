-- Notifications: which reaction (for the wording), and the event each came from (one row per event across processes)
ALTER TABLE "notifications" ADD COLUMN "reaction" "ReactionType";
ALTER TABLE "notifications" ADD COLUMN "event_id" TEXT;
CREATE UNIQUE INDEX "notifications_event_id_key" ON "notifications"("event_id");
