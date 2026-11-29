import { Account, AuthTokens } from "../domain";
import { AccessTokenSigner, Clock, RefreshTokenFactory, SessionRepository } from "../ports";
import { AccountsConfig } from "./AccountsConfig";
import { RequestContext } from "./RequestContext";

const DAY_MS = 24 * 60 * 60 * 1000;

/** Opens a session for a device and mints its first pair of tokens */
export class SessionIssuer {
  constructor(
    private sessions: SessionRepository,
    private signer: AccessTokenSigner,
    private refreshTokens: RefreshTokenFactory,
    private clock: Clock,
    private config: AccountsConfig
  ) {}

  async open(account: Account, context: RequestContext): Promise<AuthTokens> {
    const refresh_token = this.refreshTokens.generate();
    const refresh_token_expires_at = this.refreshExpiry();
    const session = await this.sessions.create({
      user_id: account.id,
      refresh_token_hash: this.refreshTokens.hash(refresh_token),
      user_agent: context.userAgent,
      expires_at: refresh_token_expires_at,
    });
    return { ...this.accessToken(account.id, session.id), refresh_token, refresh_token_expires_at };
  }

  accessToken(userId: string, sessionId: string): Pick<AuthTokens, "access_token" | "access_token_expires_at"> {
    const access_token_expires_at = new Date(this.clock.now().getTime() + this.config.accessTokenTtlSeconds * 1000);
    const access_token = this.signer.sign({ user_id: userId, session_id: sessionId }, access_token_expires_at);
    return { access_token, access_token_expires_at };
  }

  refreshExpiry(): Date {
    return new Date(this.clock.now().getTime() + this.config.refreshTokenTtlDays * DAY_MS);
  }
}
