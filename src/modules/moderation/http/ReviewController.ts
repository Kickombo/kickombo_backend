import { Request, Response } from "express";
import { AppError, ErrorCode } from "@/errors";
import { ApiResponse } from "@/http";
import { ReviewReports } from "../application";
import { ReportStatus } from "../domain";

const STATUSES: ReportStatus[] = ["OPEN", "ACTIONED", "DISMISSED"];

const reviewer = (req: Request): string => {
  if (!req.user) throw new AppError(ErrorCode.AUTH_TOKEN_MISSING);
  return req.user.id;
};

const param = (req: Request, name: string): string => String(req.params[name] ?? "");

/** The report queue for moderators and admins (decision S5) */
export class ReviewController {
  constructor(private review: ReviewReports) {}

  list = async (req: Request, res: Response) => {
    const status = String(req.query.status ?? "OPEN") as ReportStatus;
    if (!STATUSES.includes(status)) throw new AppError(ErrorCode.VALIDATION_FAILED, { details: [{ field: "status", rule: "allowed" }] });
    const page = await this.review.list(status, { first: Number(req.query.first) || undefined, after: req.query.after ? String(req.query.after) : undefined });
    ApiResponse.ok(req, res, "success.REPORTS_RETRIEVED", page);
  };

  action = async (req: Request, res: Response) => {
    const closed = await this.review.action(reviewer(req), param(req, "id"));
    ApiResponse.ok(req, res, "success.REPORT_ACTIONED", { closed });
  };

  dismiss = async (req: Request, res: Response) => {
    const closed = await this.review.dismiss(reviewer(req), param(req, "id"));
    ApiResponse.ok(req, res, "success.REPORT_DISMISSED", { closed });
  };

  liftSuspension = async (req: Request, res: Response) => {
    await this.review.liftSuspension(param(req, "id"));
    ApiResponse.ok(req, res, "success.SUSPENSION_LIFTED");
  };
}
