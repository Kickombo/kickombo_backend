import { Role } from "@prisma/client";
import { TokenService } from "@/services/token";
import { Response, NextFunction, Request } from "express";
import { ErrorCode } from "@/interfaces";
import { getErrorCode } from "@/utils/error";

const protect = async (req: Request, res: Response, next: NextFunction) => {
  let token!: string;

  try {
    const tokenService = new TokenService();
    if (
      req.headers.authorization &&
      req.headers.authorization.startsWith("Bearer")
    ) {
      token = req.headers.authorization.split(" ")[1];
      const user: any = await tokenService.verifyAccessToken(token);
      req.user = user;

      next();
    }
    if (!token) {
      res.status(401);
      throw new Error(ErrorCode.TOKEN_EXPIRED);
    }
  } catch (error: any) {
    res.status(401);
    res.json({
      error: true,
      code: getErrorCode(error.message),
      messsage: error.message,
    });
  }
};

const admin = async (req: Request, res: Response, next: NextFunction) => {
  if (!req?.user) {
    res.status(401);
    throw new Error(ErrorCode.UNAUTHORIZED);
  }

  if (req.user.role !== Role.ADMIN) {
    res.status(403);
    throw new Error("Not Authorized as an Admin");
  }

  // const adminUser = await prisma.admin.findUnique({
  //   where: { user_id: req.user.id },
  //   include: { roles: true },
  // });

  if (!req?.user?.admin) {
    res.status(403);
    throw new Error("Admin record not found");
  }

  // req.admin = adminUser;
  next();
};

const checkPermission = (requiredPermission: string) => {
  return (req: Request, res: Response, next: NextFunction) => {
    if (!req.user?.admin) {
      res.status(403);
      throw new Error("Not Authorized as an Admin");
    }

    const hasPermission = req.user?.admin.roles.some(
      (role: { permissions: string | string[] }) =>
        role.permissions.includes(requiredPermission)
    );

    if (!hasPermission) {
      res.status(403);
      throw new Error("You don't have the required permission");
    }

    next();
  };
};

/**
 * @param roles - Roles that the user must have to access the route (string or array), if string, separate with '|'
 */
const userAccess = (roles: string | string[]) => {
  return (req: Request, res: Response, next: NextFunction) => {
    if (!req.user) {
      res.status(403);
      throw new Error(ErrorCode.UNAUTHORIZED);
    }
    const userRoles = Array.isArray(roles) ? roles : roles.split("|");
    const hasPermission = userRoles.includes(req?.user?.role);

    if (!hasPermission) {
      res.status(403);
      throw new Error(ErrorCode.UNAUTHORIZED);
    }

    next();
  };
};

export { protect, admin, checkPermission, userAccess };
