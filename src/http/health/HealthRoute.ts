import { Router } from "express";
import { AppError, ErrorCode } from "@/errors";
import { ApiResponse } from "../ApiResponse";

/** Anything that can answer "is the database there?" (Prisma's $queryRaw in the app) */
export interface DatabasePing {
  ping(): Promise<void>;
}

/** GET /api/health: 200 when the API and its database answer, 503 otherwise. Hosts use it to decide whether a deploy is healthy */
export class HealthRoute {
  static router(database: DatabasePing): Router {
    const router = Router();
    router.get("/", async (req, res) => {
      try {
        await database.ping();
      } catch (cause) {
        throw new AppError(ErrorCode.SERVICE_UNAVAILABLE, { cause });
      }
      ApiResponse.ok(req, res, "info.HEALTH_OK", { database: "up" });
    });
    return router;
  }
}
