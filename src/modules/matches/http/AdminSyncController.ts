import { Request, Response } from "express";
import { ApiResponse } from "@/http";
import { SyncMatches } from "../application";

/** Admin trigger: run one fixtures and one live sync now (decision M4) */
export class AdminSyncController {
  constructor(private sync: SyncMatches) {}

  run = async (req: Request, res: Response) => {
    const fixtures = await this.sync.fixtures();
    const live = await this.sync.live();
    ApiResponse.ok(req, res, "success.MATCH_SYNC_DONE", { fixtures, live });
  };
}
