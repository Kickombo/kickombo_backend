import { Account, isSessionActive } from "../domain";
import { AccessTokenSigner, AccountRepository, Clock, SessionRepository } from "../ports";

export interface Authenticated {
  account: Account;
  session_id: string;
}

/**
 * Who an access token belongs to, or null when the token is bad or expired,
 * its session was signed out, or the account is gone. Signing a device out
 * takes effect at once, not when its access token runs out.
 */
export class Authenticate {
  constructor(
    private signer: AccessTokenSigner,
    private accounts: AccountRepository,
    private sessions: SessionRepository,
    private clock: Clock
  ) {}

  async execute(accessToken: string): Promise<Authenticated | null> {
    const claims = this.signer.verify(accessToken);
    if (!claims) return null;

    const [account, session] = await Promise.all([
      this.accounts.findById(claims.user_id),
      this.sessions.findById(claims.session_id),
    ]);
    if (!account || !session || session.user_id !== account.id || !isSessionActive(session, this.clock.now())) return null;
    // A suspension takes effect on the next request, whatever token is held
    if (account.suspended_at) return null;
    return { account, session_id: session.id };
  }

  /** Same, from an "Authorization: Bearer <token>" value */
  async fromBearer(header: unknown): Promise<Authenticated | null> {
    if (typeof header !== "string" || !header.startsWith("Bearer ")) return null;
    return this.execute(header.slice("Bearer ".length));
  }
}
