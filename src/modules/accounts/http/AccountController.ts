import { Request, Response } from "express";
import { ApiResponse } from "@/http";
import { DeleteAccount } from "../application";
import { BodyReader } from "./BodyReader";
import { signedIn } from "./requestFacts";

/** REST transport for the signed-in user's own account */
export class AccountController {
  constructor(private deleteAccount: DeleteAccount) {}

  remove = async (req: Request, res: Response) => {
    const body = new BodyReader(req.body);
    const password = body.string("password");
    body.check();

    await this.deleteAccount.execute(signedIn(req).userId, password);
    ApiResponse.ok(req, res, "success.ACCOUNT_DELETED");
  };
}
