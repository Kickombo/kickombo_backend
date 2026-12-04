export const REPORT_REASONS = ["SPAM", "ABUSE", "HATE", "MISINFORMATION", "OTHER"] as const;
export type ReportReason = (typeof REPORT_REASONS)[number];
export type ReportStatus = "OPEN" | "ACTIONED" | "DISMISSED";

/** What's reported: a kick, or a person (exactly one) */
export type ReportTarget = { kick_id: string; reported_user_id?: never } | { reported_user_id: string; kick_id?: never };

export interface NewReport {
  reporter_id: string;
  kick_id: string | null;
  reported_user_id: string | null;
  reason: ReportReason;
  details: string | null;
}

export interface ReportView extends NewReport {
  id: string;
  status: ReportStatus;
  reviewed_by_id: string | null;
  resolved_at: Date | null;
  created_at: Date;
}
