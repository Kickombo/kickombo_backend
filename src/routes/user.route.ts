import express, { RequestHandler, Router } from "express";
import { getProfile } from "@/controllers/user.controller/retrieve";

// Sign-up and sign-in moved to /api/auth (accounts module)
export const userRoutes = (requireAuth: RequestHandler): Router => {
  const router = express.Router();
  router.get("/profile", requireAuth, getProfile);
  return router;
};
