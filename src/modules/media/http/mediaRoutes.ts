import express, { RequestHandler, Router } from "express";
import { ApiResponse } from "@/http";
import { LocalDiskStorage } from "../infrastructure";
import { AdminCleanUpController } from "./AdminCleanUpController";
import { MediaController } from "./MediaController";

/** Mounted at /api/media */
export const mediaRoutes = (controller: MediaController, requireAuth: RequestHandler, local?: LocalDiskStorage): Router => {
  const router = express.Router();
  router.post("/uploads", requireAuth, controller.create);
  router.post("/:id/confirm", requireAuth, controller.confirmUpload);

  // Development only: the signed link in the upload ticket carries the permission
  if (local) {
    router.put("/local/:token", async (req, res) => {
      await local.receive(String(req.params.token), req.headers["content-type"], req);
      ApiResponse.ok(req, res, "success.UPLOAD_RECEIVED");
    });
  }
  return router;
};

/** Mounted at /api/admin/media; admins only */
export const adminMediaRoutes = (controller: AdminCleanUpController, guards: RequestHandler[]): Router => {
  const router = express.Router();
  router.post("/cleanup", ...guards, controller.run);
  return router;
};

/** Development only: serves stored files, mounted at /media-files */
export const localFileRoutes = (baseDir: string): Router => {
  const router = express.Router();
  router.use(express.static(baseDir, { dotfiles: "deny", index: false, fallthrough: true }));
  return router;
};
