import express, { Router } from "express";
import { AuthController } from "./AuthController";
import { AuthGuard } from "./AuthGuard";
import { EmailController } from "./EmailController";
import { PasswordController } from "./PasswordController";

export interface AuthControllers {
  auth: AuthController;
  email: EmailController;
  password: PasswordController;
}

/** Mounted at /api/auth */
export const authRoutes = ({ auth, email, password }: AuthControllers, guard: AuthGuard): Router => {
  const router = express.Router();
  router.post("/register", auth.register);
  router.post("/login", auth.logIn);
  router.post("/refresh", auth.refresh);
  router.post("/logout", guard.required, auth.logOut);
  router.get("/sessions", guard.required, auth.sessions);
  router.delete("/sessions/:id", guard.required, auth.revokeSession);

  router.post("/email/resend", guard.required, email.resend);
  router.post("/email/verify", guard.required, email.confirm);

  router.post("/password/forgot", password.forgot);
  router.post("/password/reset", password.resetPassword);
  return router;
};
