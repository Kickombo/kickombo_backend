// Events this module publishes
declare module "@/shared/events" {
  interface EventMap {
    "moderation.ReportFiled": { report_id: string };
    "moderation.ReportActioned": { report_id: string; kick_id: string | null; user_id: string | null };
  }
}

export {};
