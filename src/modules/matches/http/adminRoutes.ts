import express, { RequestHandler, Router } from "express";
import { AdminSyncController } from "./AdminSyncController";

/** Mounted at /api/admin/matches; signed-in admins only */
export const adminRoutes = (controller: AdminSyncController, guards: RequestHandler[]): Router => {
  const router = express.Router();
  router.post("/sync", ...guards, controller.run);
  return router;
};
