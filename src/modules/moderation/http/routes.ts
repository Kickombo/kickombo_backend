import express, { RequestHandler, Router } from "express";
import { ReportController } from "./ReportController";
import { ReviewController } from "./ReviewController";

/** Mounted at /api/reports; signed-in fans */
export const reportRoutes = (controller: ReportController, signedIn: RequestHandler): Router => {
  const router = express.Router();
  router.post("/", signedIn, controller.create);
  return router;
};

/** Mounted at /api/admin/moderation; moderators and admins */
export const reviewRoutes = (controller: ReviewController, guards: RequestHandler[]): Router => {
  const router = express.Router();
  router.get("/reports", ...guards, controller.list);
  router.post("/reports/:id/action", ...guards, controller.action);
  router.post("/reports/:id/dismiss", ...guards, controller.dismiss);
  router.delete("/users/:id/suspension", ...guards, controller.liftSuspension);
  return router;
};
