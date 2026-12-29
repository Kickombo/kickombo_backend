import { AppError, ErrorCode } from "@/errors";
import { EventBus } from "@/shared/events";
import { Account, AccountRules, AuthTokens, NewAccountInput } from "../domain";
import { AccountRepository, PasswordHasher } from "../ports";
import { RequestContext } from "./RequestContext";
import { SessionIssuer } from "./SessionIssuer";
import { CodeDeliveryReport } from "./CodeDelivery";
import { SendEmailVerification } from "./SendEmailVerification";

export interface RegisterResult {
  account: Account;
  tokens: AuthTokens;
  /** How the verification email went; sign-up succeeds either way */
  delivery: CodeDeliveryReport;
}

/** Creates an account, signs the new user in on this device, and emails the verification code (in the request, so the reply can say how that went) */
export class RegisterAccount {
  constructor(
    private accounts: AccountRepository,
    private hasher: PasswordHasher,
    private issuer: SessionIssuer,
    private events: EventBus,
    private verification: SendEmailVerification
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
    const delivery = await this.verification.forNewAccount(account, context.locale);
    return { account, tokens, delivery };
  }
}
