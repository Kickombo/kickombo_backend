import { Request, Response } from "express";
import { AppError, ErrorCode } from "@/errors";
import { ApiResponse } from "@/http";
import { ConfirmUpload, RequestUpload } from "../application";
import { MediaKind } from "../domain";

const KINDS: MediaKind[] = ["IMAGE", "VIDEO"];

const optionalInt = (value: unknown): number | undefined =>
  value === undefined || value === null ? undefined : Number.isInteger(value) && (value as number) > 0 ? (value as number) : NaN;

/** REST transport for uploads: announce a file, then confirm it arrived */
export class MediaController {
  constructor(private request: RequestUpload, private confirm: ConfirmUpload) {}

  create = async (req: Request, res: Response) => {
    const body = (req.body ?? {}) as Record<string, unknown>;
    const problems: { field: string; rule: string }[] = [];
    if (!KINDS.includes(body.kind as MediaKind)) problems.push({ field: "kind", rule: "one_of:IMAGE,VIDEO" });
    if (typeof body.mime_type !== "string") problems.push({ field: "mime_type", rule: "required" });
    if (!Number.isInteger(body.size_bytes)) problems.push({ field: "size_bytes", rule: "integer" });
    const width = optionalInt(body.width);
    const height = optionalInt(body.height);
    const duration_ms = optionalInt(body.duration_ms);
    for (const [field, value] of Object.entries({ width, height, duration_ms })) {
      if (Number.isNaN(value)) problems.push({ field, rule: "positive_integer" });
    }
    if (problems.length) throw new AppError(ErrorCode.VALIDATION_FAILED, { details: problems });

    const ticket = await this.request.execute(this.userId(req), {
      kind: body.kind as MediaKind,
      mime_type: body.mime_type as string,
      size_bytes: body.size_bytes as number,
      width,
      height,
      duration_ms,
    });
    ApiResponse.ok(req, res, "success.UPLOAD_READY", ticket, { status: 201 });
  };

  confirmUpload = async (req: Request, res: Response) => {
    const media = await this.confirm.execute(this.userId(req), String(req.params.id));
    ApiResponse.ok(req, res, "success.UPLOAD_CONFIRMED", media);
  };

  private userId(req: Request): string {
    if (!req.user) throw new AppError(ErrorCode.AUTH_TOKEN_MISSING);
    return req.user.id;
  }
}
