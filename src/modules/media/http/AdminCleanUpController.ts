import { Request, Response } from "express";
import { ApiResponse } from "@/http";
import { CleanUpMedia } from "../application";

/** Admin: run one clean-up now (plan 0011, C2) */
export class AdminCleanUpController {
  constructor(private cleanUp: CleanUpMedia) {}

  run = async (req: Request, res: Response) => {
    ApiResponse.ok(req, res, "success.MEDIA_CLEANUP_DONE", await this.cleanUp.run());
  };
}
