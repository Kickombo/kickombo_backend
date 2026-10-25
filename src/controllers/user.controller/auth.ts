import { Request, Response } from "express";
import bcrypt from "bcryptjs";
import { prisma } from "@/prisma";
import { AppError, ErrorCode } from "@/errors";
import { ApiResponse } from "@/http";
import { TokenService } from "@/services/token";
import { MembershipService } from "@/services/user";

const tokenService = new TokenService();
const membership = new MembershipService();

// Fields returned to clients; never the password hash
const publicUser = {
  id: true,
  email: true,
  username: true,
  display_name: true,
  role: true,
  tier: true,
  premium_until: true,
  verification: true,
  email_verified: true,
  credibility_score: true,
  prediction_points: true,
  created_at: true,
  updated_at: true,
} as const;

export const register = async (req: Request, res: Response) => {
  const { email, username, password, display_name } = req.body;

  const existingUser = await prisma.user.findFirst({
    where: { OR: [{ email }, { username }] },
  });
  if (existingUser) throw new AppError(ErrorCode.USER_ALREADY_EXISTS);

  const user = await prisma.user.create({
    data: {
      email,
      username,
      display_name: display_name || username,
      password: await bcrypt.hash(password, 12),
    },
    select: publicUser,
  });

  const token = await tokenService.generateAccessToken(user.id);
  ApiResponse.ok(req, res, "success.USER_REGISTERED", { user: membership.present(user), token }, {
    params: { name: user.display_name },
    status: 201,
  });
};

export const login = async (req: Request, res: Response) => {
  const { email, password } = req.body;

  const user = await prisma.user.findUnique({
    where: { email },
    select: { ...publicUser, password: true },
  });
  if (!user || !(await bcrypt.compare(password, user.password))) {
    throw new AppError(ErrorCode.AUTH_INVALID_CREDENTIALS);
  }

  const { password: _password, ...userWithoutPassword } = user;
  const token = await tokenService.generateAccessToken(user.id);
  ApiResponse.ok(req, res, "success.USER_LOGGED_IN", { user: membership.present(userWithoutPassword), token }, {
    params: { name: user.display_name },
  });
};

export const getProfile = async (req: Request, res: Response) => {
  if (!req.user) throw new AppError(ErrorCode.AUTH_TOKEN_MISSING);

  const user = await prisma.user.findUnique({
    where: { id: req.user.id },
    select: { ...publicUser, profile: true },
  });
  if (!user) throw new AppError(ErrorCode.USER_NOT_FOUND);

  ApiResponse.ok(req, res, "success.PROFILE_RETRIEVED", membership.present(user));
};
