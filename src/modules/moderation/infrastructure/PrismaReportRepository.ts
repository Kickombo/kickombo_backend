import { PrismaClient } from "@/prisma/generated/client";
import { CursorPosition, keysetAfter } from "@/shared/pagination";
import { NewReport, ReportStatus, ReportView } from "../domain";
import { ReportRepository } from "../ports";

type Target = { kick_id: string | null; reported_user_id: string | null };
// A kick report is about the kick; a person report is about the person alone
const about = (t: Target) => (t.kick_id ? { kick_id: t.kick_id } : { kick_id: null, reported_user_id: t.reported_user_id });

export class PrismaReportRepository implements ReportRepository {
  constructor(private prisma: PrismaClient) {}

  findOpen(reporterId: string, target: Target): Promise<ReportView | null> {
    return this.prisma.report.findFirst({ where: { reporter_id: reporterId, status: "OPEN", ...about(target) } });
  }

  create(report: NewReport): Promise<ReportView> {
    return this.prisma.report.create({ data: report });
  }

  byId(id: string): Promise<ReportView | null> {
    return this.prisma.report.findUnique({ where: { id } });
  }

  list(status: ReportStatus, after: CursorPosition | null, take: number): Promise<ReportView[]> {
    return this.prisma.report.findMany({
      where: { status, ...keysetAfter(after, "created_at", "id", "asc") },
      orderBy: [{ created_at: "asc" }, { id: "asc" }],
      take,
    });
  }

  async closeOpenFor(target: Target, status: ReportStatus, reviewerId: string, at: Date): Promise<number> {
    const { count } = await this.prisma.report.updateMany({
      where: { status: "OPEN", ...about(target) },
      data: { status, reviewed_by_id: reviewerId, resolved_at: at },
    });
    return count;
  }
}
