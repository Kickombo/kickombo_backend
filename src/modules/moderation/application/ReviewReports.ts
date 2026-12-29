import { AppError, ErrorCode } from "@/errors";
import { EventBus } from "@/shared/events";
import { Page, PageRequest, Pager } from "@/shared/pagination";
import { ReportStatus, ReportView } from "../domain";
import { Enforcement, ReportRepository } from "../ports";

/**
 * A moderator works the queue (decisions S4, S5). Actioning removes the kick or
 * suspends the person; every other open report on the same thing closes with it.
 */
export class ReviewReports {
  constructor(
    private reports: ReportRepository,
    private enforcement: Enforcement,
    private events: EventBus,
    private now: () => Date = () => new Date()
  ) {}

  async list(status: ReportStatus, page: PageRequest): Promise<Page<ReportView>> {
    const pager = new Pager(page);
    const rows = await this.reports.list(status, pager.after, pager.fetchSize);
    return pager.page(rows, (r) => ({ at: r.created_at, id: r.id }));
  }

  /** Returns how many reports it closed */
  async action(reviewerId: string, reportId: string): Promise<number> {
    const report = await this.open(reportId);
    if (report.kick_id) await this.enforcement.removeKick(report.reported_user_id!, report.kick_id);
    else await this.enforcement.suspend(report.reported_user_id!);
    const closed = await this.reports.closeOpenFor(report, "ACTIONED", reviewerId, this.now());
    await this.events.publish("moderation.ReportActioned", { report_id: report.id, kick_id: report.kick_id, user_id: report.reported_user_id });
    return closed;
  }

  async dismiss(reviewerId: string, reportId: string): Promise<number> {
    const report = await this.open(reportId);
    return this.reports.closeOpenFor(report, "DISMISSED", reviewerId, this.now());
  }

  async liftSuspension(userId: string): Promise<void> {
    if (!(await this.enforcement.lift(userId))) throw new AppError(ErrorCode.USER_NOT_FOUND);
  }

  private async open(reportId: string): Promise<ReportView> {
    const report = await this.reports.byId(reportId);
    if (!report) throw new AppError(ErrorCode.REPORT_NOT_FOUND);
    if (report.status !== "OPEN") throw new AppError(ErrorCode.REPORT_CLOSED);
    return report;
  }
}
