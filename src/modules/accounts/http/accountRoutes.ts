import express, { Router } from "express";
import { AccountController } from "./AccountController";
import { AuthGuard } from "./AuthGuard";

/** Mounted at /api/users */
export const accountRoutes = (controller: AccountController, guard: AuthGuard): Router => {
  const router = express.Router();
  router.get("/profile", guard.required, controller.profile);
  router.delete("/me", guard.required, controller.remove);
  return router;
};
