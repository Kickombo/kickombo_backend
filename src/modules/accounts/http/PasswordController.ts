import { Request, Response } from "express";
import { ApiResponse } from "@/http";
import { RequestPasswordReset, ResetPassword } from "../application";
import { BodyReader } from "@/http";
import { requestContext } from "./requestFacts";

/** REST transport for resetting a forgotten password */
export class PasswordController {
  constructor(private request: RequestPasswordReset, private reset: ResetPassword) {}

  forgot = async (req: Request, res: Response) => {
    const body = new BodyReader(req.body);
    const email = body.string("email");
    body.check();

    const delivery = await this.request.execute(email, requestContext(req).locale);
    // In production the same reply whether or not the email has an account (delivery is only reported on test servers)
    const key = delivery && !delivery.sent ? "info.EMAIL_NOT_SENT_CODE_INCLUDED" : "info.PASSWORD_RESET_REQUESTED";
    ApiResponse.ok(req, res, key, delivery ? { delivery } : undefined);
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
