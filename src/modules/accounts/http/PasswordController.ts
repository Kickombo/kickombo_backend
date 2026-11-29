import { Request, Response } from "express";
import { ApiResponse } from "@/http";
import { RequestPasswordReset, ResetPassword } from "../application";
import { BodyReader } from "./BodyReader";
import { requestContext } from "./requestFacts";

/** REST transport for resetting a forgotten password */
export class PasswordController {
  constructor(private request: RequestPasswordReset, private reset: ResetPassword) {}

  forgot = async (req: Request, res: Response) => {
    const body = new BodyReader(req.body);
    const email = body.string("email");
    body.check();

    await this.request.execute(email, requestContext(req).locale);
    // Same reply whether or not the email has an account
    ApiResponse.ok(req, res, "info.PASSWORD_RESET_REQUESTED");
  };

  resetPassword = async (req: Request, res: Response) => {
    const body = new BodyReader(req.body);
    const email = body.string("email");
    const code = body.string("code");
    const password = body.string("password");
    body.check();

    await this.reset.execute(email, code, password);
    ApiResponse.ok(req, res, "success.PASSWORD_RESET");
  };
}
