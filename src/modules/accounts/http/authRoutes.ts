import express, { RequestHandler, Router } from "express";
import { RateAction, Throttle } from "@/shared/ratelimit";
import { AuthController } from "./AuthController";
import { AuthGuard } from "./AuthGuard";
import { EmailController } from "./EmailController";
import { PasswordController } from "./PasswordController";

export interface AuthControllers {
  auth: AuthController;
  email: EmailController;
  password: PasswordController;
}

/** Counts the request against the caller's address; signed-out routes have no person to count (decision S6) */
const perAddress = (throttle: Throttle, action: RateAction): RequestHandler => async (req, _res, next) => {
  await throttle.check(action, req.ip ?? "unknown");
  next();
};

/** Mounted at /api/auth */
export const authRoutes = ({ auth, email, password }: AuthControllers, guard: AuthGuard, throttle: Throttle): Router => {
  const router = express.Router();
  router.post("/register", perAddress(throttle, "signup"), auth.register);
  router.post("/login", perAddress(throttle, "login"), auth.logIn);
  router.post("/refresh", auth.refresh);
  router.post("/logout", guard.required, auth.logOut);
  router.get("/sessions", guard.required, auth.sessions);
  router.delete("/sessions/:id", guard.required, auth.revokeSession);

  router.post("/email/resend", guard.required, email.resend);
  router.post("/email/verify", guard.required, email.confirm);

  router.post("/password/forgot", perAddress(throttle, "password_reset"), password.forgot);
  router.post("/password/reset", password.resetPassword);
  return router;
};
