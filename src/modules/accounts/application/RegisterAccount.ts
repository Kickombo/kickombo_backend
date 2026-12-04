import { AppError, ErrorCode } from "@/errors";
import { EventBus } from "@/shared/events";
import { Account, AccountRules, AuthTokens, NewAccountInput } from "../domain";
import { AccountRepository, PasswordHasher } from "../ports";
import { RequestContext } from "./RequestContext";
import { SessionIssuer } from "./SessionIssuer";

export interface RegisterResult {
  account: Account;
  tokens: AuthTokens;
}

/** Creates an account and signs the new user in on this device */
export class RegisterAccount {
  constructor(
    private accounts: AccountRepository,
    private hasher: PasswordHasher,
    private issuer: SessionIssuer,
    private events: EventBus
  ) {}

  async execute(input: NewAccountInput, context: RequestContext): Promise<RegisterResult> {
    const data = AccountRules.validate(input);
    if (await this.accounts.existsWithEmailOrUsername(data.email, data.username)) {
      throw new AppError(ErrorCode.USER_ALREADY_EXISTS);
    }

    const account = await this.accounts.create({
      email: data.email,
      username: data.username,
      display_name: data.display_name,
      password_hash: await this.hasher.hash(data.password),
    });
    const tokens = await this.issuer.open(account, context);

    await this.events.publish("accounts.AccountRegistered", {
      user_id: account.id,
      email: account.email,
      display_name: account.display_name,
      locale: context.locale,
    });
    return { account, tokens };
  }
}
