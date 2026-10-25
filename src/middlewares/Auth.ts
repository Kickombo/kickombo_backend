import { NextFunction, Request, Response } from "express";
import { Role } from "@/prisma/generated/client";
import { AppError, ErrorCode, ErrorNormalizer } from "@/errors";
import { TokenService } from "@/services/token";

const tokenService = new TokenService();

const protect = async (req: Request, _res: Response, next: NextFunction) => {
  const header = req.headers.authorization ?? "";
  if (!header.startsWith("Bearer ")) throw new AppError(ErrorCode.AUTH_TOKEN_MISSING);

  try {
    const user = await tokenService.verifyAccessToken(header.slice("Bearer ".length));
    if (!user) throw new AppError(ErrorCode.AUTH_TOKEN_INVALID);
    req.user = user;
  } catch (error) {
    throw ErrorNormalizer.normalize(error);
  }
  next();
};

const admin = (req: Request, _res: Response, next: NextFunction) => {
  if (!req.user) throw new AppError(ErrorCode.AUTH_TOKEN_MISSING);
  if (req.user.role !== Role.ADMIN) throw new AppError(ErrorCode.AUTH_ADMIN_ONLY);
  next();
};

// Report review and content moderation: moderators and admins
const moderator = (req: Request, _res: Response, next: NextFunction) => {
  if (!req.user) throw new AppError(ErrorCode.AUTH_TOKEN_MISSING);
  if (req.user.role !== Role.ADMIN && req.user.role !== Role.MODERATOR) throw new AppError(ErrorCode.AUTH_FORBIDDEN);
  next();
};

/**
 * @param roles - Roles that may access the route (array, or a string separated with '|')
 */
const userAccess = (roles: string | string[]) => {
  return (req: Request, _res: Response, next: NextFunction) => {
    if (!req.user) throw new AppError(ErrorCode.AUTH_TOKEN_MISSING);
    const allowed = Array.isArray(roles) ? roles : roles.split("|");
    if (!allowed.includes(req.user.role)) throw new AppError(ErrorCode.AUTH_FORBIDDEN);
    next();
  };
};

export { protect, admin, moderator, userAccess };
