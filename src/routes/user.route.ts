import express from "express";
import { register, login, getProfile } from "@/controllers/user.controller/auth";
import { protect } from "@/middlewares";

const router = express.Router();

// Authentication routes
router.post("/register", register);
router.post("/login", login);
router.get("/profile", protect, getProfile);

export { router as UserRoutes };
