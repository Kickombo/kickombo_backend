import { CursorPosition } from "@/shared/pagination";
import { NewReport, ReportStatus, ReportView } from "../domain";

export interface ReportRepository {
  /** The reporter's open report on the same kick or person, if any */
  findOpen(reporterId: string, target: { kick_id: string | null; reported_user_id: string | null }): Promise<ReportView | null>;
  create(report: NewReport): Promise<ReportView>;
  byId(id: string): Promise<ReportView | null>;
  /** Oldest first, so the queue is worked in order */
  list(status: ReportStatus, after: CursorPosition | null, take: number): Promise<ReportView[]>;
  /** Closes every open report on this kick or person; returns how many */
  closeOpenFor(target: { kick_id: string | null; reported_user_id: string | null }, status: ReportStatus, reviewerId: string, at: Date): Promise<number>;
}
