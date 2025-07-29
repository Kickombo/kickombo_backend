import express from "express";
import { register, login, getProfile } from "@/controllers/user.Controller/auth";

const router = express.Router();

// Authentication routes
router.post("/register", register);
router.post("/login", login);
router.get("/profile", getProfile);

export { router as UserRoutes };
