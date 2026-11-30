import { AppError, ErrorCode } from "@/errors";
import { EventBus } from "@/shared/events";
import { Settings } from "@/shared/settings";
import { REPORT_REASONS, ReportReason, ReportView } from "../domain";
import { KickAuthors, People, ReportRepository } from "../ports";
import { ModerationSettings } from "./moderationSettings";
import { Throttle } from "@/shared/ratelimit";

export interface ReportInput {
  kick_id?: string | null;
  user_id?: string | null;
  reason: string;
  details?: string | null;
}

/** A fan reports a kick or a person (decision S3). Reporting the same thing again returns the open report */
export class FileReport {
  constructor(
    private reports: ReportRepository,
    private kicks: KickAuthors,
    private people: People,
    private settings: Settings,
    private events: EventBus,
    private throttle: Throttle
  ) {}

  async execute(reporterId: string, input: ReportInput): Promise<ReportView> {
    await this.throttle.check("report", reporterId);
    const details = input.details?.trim() || null;
    await this.validate(input, details);

    // A kick report also records whose kick it is, so a moderator sees both
    const kickAuthor = input.kick_id ? await this.kicks.authorOf(input.kick_id) : null;
    if (input.kick_id && !kickAuthor) throw new AppError(ErrorCode.KICK_NOT_FOUND);
    if (input.user_id && !(await this.people.summaries([input.user_id])).length) throw new AppError(ErrorCode.USER_NOT_FOUND);
    if ((kickAuthor ?? input.user_id) === reporterId) throw new AppError(ErrorCode.REPORT_SELF);

    const target = { kick_id: input.kick_id ?? null, reported_user_id: input.kick_id ? kickAuthor : input.user_id! };
    const open = await this.reports.findOpen(reporterId, target);
    if (open) return open;

    const report = await this.reports.create({ reporter_id: reporterId, ...target, reason: input.reason as ReportReason, details });
    await this.events.publish("moderation.ReportFiled", { report_id: report.id });
    return report;
  }

  private async validate(input: ReportInput, details: string | null): Promise<void> {
    const problems: { field: string; rule: string; max?: number }[] = [];
    if (Boolean(input.kick_id) === Boolean(input.user_id)) problems.push({ field: "kick_id", rule: "one_of" });
    if (!(REPORT_REASONS as readonly string[]).includes(input.reason)) problems.push({ field: "reason", rule: "allowed" });
    const max = await this.settings.get(ModerationSettings.detailsMax);
    if (details && [...details].length > max) problems.push({ field: "details", rule: "max", max });
    if (problems.length) throw new AppError(ErrorCode.VALIDATION_FAILED, { details: problems });
  }
}
