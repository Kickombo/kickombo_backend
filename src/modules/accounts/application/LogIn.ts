import { AppError, ErrorCode } from "@/errors";
import { Account, AccountRules, AccountWithPassword, AuthTokens } from "../domain";
import { AccountRepository, PasswordHasher } from "../ports";
import { RequestContext } from "./RequestContext";
import { SessionIssuer } from "./SessionIssuer";

export interface LogInResult {
  account: Account;
  tokens: AuthTokens;
}

/** Checks email and password and opens a session for this device */
export class LogIn {
  constructor(
    private accounts: AccountRepository,
    private hasher: PasswordHasher,
    private issuer: SessionIssuer,
    // Compared against when the email is unknown, so both failures take the same time
    private dummyHash: string
  ) {}

  async execute(email: string, password: string, context: RequestContext): Promise<LogInResult> {
    const found = await this.accounts.findByEmailWithPassword(AccountRules.normaliseEmail(email));
    const matches = await this.hasher.verify(password, found?.password_hash ?? this.dummyHash);
    if (!found || !matches) throw new AppError(ErrorCode.AUTH_INVALID_CREDENTIALS);
    // Only said after the right password, so it can't be used to probe accounts
    if (found.suspended_at) throw new AppError(ErrorCode.ACCOUNT_SUSPENDED);

    const account = LogIn.withoutPassword(found);
    return { account, tokens: await this.issuer.open(account, context) };
  }

  private static withoutPassword({ password_hash: _hash, ...account }: AccountWithPassword): Account {
    return account;
  }
}
