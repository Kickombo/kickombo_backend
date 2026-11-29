import { Request, Response } from "express";
import { AppError, ErrorCode } from "@/errors";
import { ApiResponse } from "@/http";
import { Membership } from "../domain";
import { ListSessions, LogIn, RefreshSession, RegisterAccount, RequestContext, SignOutSession } from "../application";
import { BodyReader } from "./BodyReader";

export interface AuthUseCases {
  register: RegisterAccount;
  logIn: LogIn;
  refresh: RefreshSession;
  signOut: SignOutSession;
  listSessions: ListSessions;
}

/** REST transport for sign-up, sign-in and sessions: reads input, calls a use case, shapes the reply */
export class AuthController {
  constructor(private useCases: AuthUseCases) {}

  register = async (req: Request, res: Response) => {
    const body = new BodyReader(req.body);
    const input = {
      email: body.string("email"),
      username: body.string("username"),
      password: body.string("password"),
      display_name: body.optionalString("display_name"),
    };
    body.check();

    const { account, tokens } = await this.useCases.register.execute(input, this.context(req));
    ApiResponse.ok(req, res, "success.USER_REGISTERED", { user: Membership.present(account), ...tokens }, {
      params: { name: account.display_name },
      status: 201,
    });
  };

  logIn = async (req: Request, res: Response) => {
    const body = new BodyReader(req.body);
    const email = body.string("email");
    const password = body.string("password");
    body.check();

    const { account, tokens } = await this.useCases.logIn.execute(email, password, this.context(req));
    ApiResponse.ok(req, res, "success.USER_LOGGED_IN", { user: Membership.present(account), ...tokens }, {
      params: { name: account.display_name },
    });
  };

  refresh = async (req: Request, res: Response) => {
    const body = new BodyReader(req.body);
    const refreshToken = body.string("refresh_token");
    body.check();

    ApiResponse.ok(req, res, "success.TOKENS_REFRESHED", await this.useCases.refresh.execute(refreshToken));
  };

  logOut = async (req: Request, res: Response) => {
    const { userId, sessionId } = this.signedIn(req);
    await this.useCases.signOut.execute(userId, sessionId);
    ApiResponse.ok(req, res, "success.LOGGED_OUT");
  };

  sessions = async (req: Request, res: Response) => {
    const { userId, sessionId } = this.signedIn(req);
    ApiResponse.ok(req, res, "success.SESSIONS_RETRIEVED", await this.useCases.listSessions.execute(userId, sessionId));
  };

  revokeSession = async (req: Request, res: Response) => {
    const { userId } = this.signedIn(req);
    await this.useCases.signOut.execute(userId, String(req.params.id));
    ApiResponse.ok(req, res, "success.SESSION_REVOKED");
  };

  private context(req: Request): RequestContext {
    return { userAgent: req.get("user-agent") ?? null };
  }

  private signedIn(req: Request): { userId: string; sessionId: string } {
    if (!req.user || !req.sessionId) throw new AppError(ErrorCode.AUTH_TOKEN_MISSING);
    return { userId: req.user.id, sessionId: req.sessionId };
  }
}
