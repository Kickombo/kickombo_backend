import { Request, Response } from "express";
import { AppError, ErrorCode } from "@/errors";
import { ApiResponse, BodyReader } from "@/http";
import { FileReport } from "../application";

const viewer = (req: Request): string => {
  if (!req.user) throw new AppError(ErrorCode.AUTH_TOKEN_MISSING);
  return req.user.id;
};

/** POST /api/reports: report a kick ({ kick_id }) or a person ({ user_id }) */
export class ReportController {
  constructor(private file: FileReport) {}

  create = async (req: Request, res: Response) => {
    const body = new BodyReader(req.body);
    const input = {
      kick_id: body.optionalString("kick_id"),
      user_id: body.optionalString("user_id"),
      reason: body.string("reason"),
      details: body.optionalString("details"),
    };
    body.check();
    const report = await this.file.execute(viewer(req), input);
    ApiResponse.ok(req, res, "success.REPORT_RECEIVED", { report: { id: report.id, status: report.status } }, { status: 201 });
  };
}
