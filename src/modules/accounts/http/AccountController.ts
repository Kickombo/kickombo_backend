import { Request, Response } from "express";
import { ApiResponse } from "@/http";
import { DeleteAccount, ReadOwnAccount } from "../application";
import { Membership } from "../domain";
import { BodyReader } from "@/http";
import { signedIn } from "./requestFacts";

/** REST transport for the signed-in user's own account */
export class AccountController {
  constructor(
    private deleteAccount: DeleteAccount,
    private readOwn: ReadOwnAccount
  ) {}

  profile = async (req: Request, res: Response) => {
    const account = await this.readOwn.execute(signedIn(req).userId);
    ApiResponse.ok(req, res, "success.PROFILE_RETRIEVED", Membership.present(account));
  };

  remove = async (req: Request, res: Response) => {
    const body = new BodyReader(req.body);
    const password = body.string("password");
    body.check();

    await this.deleteAccount.execute(signedIn(req).userId, password);
    ApiResponse.ok(req, res, "success.ACCOUNT_DELETED");
  };
}
