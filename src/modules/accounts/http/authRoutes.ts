import express, { Router } from "express";
import { AuthController } from "./AuthController";
import { AuthGuard } from "./AuthGuard";

/** Mounted at /api/auth */
export const authRoutes = (controller: AuthController, guard: AuthGuard): Router => {
  const router = express.Router();
  router.post("/register", controller.register);
  router.post("/login", controller.logIn);
  router.post("/refresh", controller.refresh);
  router.post("/logout", guard.required, controller.logOut);
  router.get("/sessions", guard.required, controller.sessions);
  router.delete("/sessions/:id", guard.required, controller.revokeSession);
  return router;
};
