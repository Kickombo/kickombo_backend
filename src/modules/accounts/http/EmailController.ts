import { Request, Response } from "express";
import { ApiResponse } from "@/http";
import { SendEmailVerification, VerifyEmail } from "../application";
import { BodyReader } from "@/http";
import { requestContext, signedIn } from "./requestFacts";

/** REST transport for confirming the signed-in user's email */
export class EmailController {
  constructor(private send: SendEmailVerification, private verify: VerifyEmail) {}

  resend = async (req: Request, res: Response) => {
    const delivery = await this.send.execute(signedIn(req).userId, requestContext(req).locale);
    if (!delivery) return ApiResponse.ok(req, res, "info.EMAIL_ALREADY_VERIFIED");
    ApiResponse.ok(req, res, delivery.sent ? "success.VERIFICATION_SENT" : "info.EMAIL_NOT_SENT_CODE_INCLUDED", { delivery });
  };

  confirm = async (req: Request, res: Response) => {
    const body = new BodyReader(req.body);
    const code = body.string("code");
    body.check();

    await this.verify.execute(signedIn(req).userId, code);
    ApiResponse.ok(req, res, "success.EMAIL_VERIFIED");
  };
}
