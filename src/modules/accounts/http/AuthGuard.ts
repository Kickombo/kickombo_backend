import { NextFunction, Request, Response } from "express";
import { AppError, ErrorCode } from "@/errors";
import { Authenticate } from "../application";

/** Express middleware that puts the signed-in account on `req.user` */
export class AuthGuard {
  constructor(private authenticate: Authenticate) {}

  required = async (req: Request, _res: Response, next: NextFunction) => {
    const header = req.headers.authorization;
    if (!header?.startsWith("Bearer ")) throw new AppError(ErrorCode.AUTH_TOKEN_MISSING);

    const result = await this.authenticate.fromBearer(header);
    if (!result) throw new AppError(ErrorCode.AUTH_TOKEN_INVALID);
    req.user = result.account;
    req.sessionId = result.session_id;
    next();
  };
}
