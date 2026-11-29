import { Request, Response } from "express";
import { prisma } from "@/prisma";
import { AppError, ErrorCode } from "@/errors";
import { ApiResponse } from "@/http";
import { Membership } from "@/modules/accounts";

// Legacy: moves into a profiles module when profiles are built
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

export const getProfile = async (req: Request, res: Response) => {
  if (!req.user) throw new AppError(ErrorCode.AUTH_TOKEN_MISSING);

  const user = await prisma.user.findUnique({
    where: { id: req.user.id },
    select: { ...publicUser, profile: true },
  });
  if (!user) throw new AppError(ErrorCode.USER_NOT_FOUND);

  ApiResponse.ok(req, res, "success.PROFILE_RETRIEVED", Membership.present(user));
};
