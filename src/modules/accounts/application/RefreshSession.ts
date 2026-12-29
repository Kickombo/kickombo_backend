import { AppError, ErrorCode } from "@/errors";
import { AuthTokens, isSessionActive } from "../domain";
import { Clock, RefreshTokenFactory, SessionRepository } from "../ports";
import { SessionIssuer } from "./SessionIssuer";

/**
 * Trades a refresh token for a new pair. The old refresh token stops working;
 * if it is presented again, someone copied it, so the whole session is revoked.
 */
export class RefreshSession {
  constructor(
    private sessions: SessionRepository,
    private refreshTokens: RefreshTokenFactory,
    private issuer: SessionIssuer,
    private clock: Clock
  ) {}

  async execute(refreshToken: string): Promise<AuthTokens> {
    const hash = this.refreshTokens.hash(refreshToken);
    const now = this.clock.now();
    const session = await this.sessions.findByTokenHash(hash);

    if (!session) {
      await this.revokeIfReused(hash, now);
      throw new AppError(ErrorCode.AUTH_TOKEN_INVALID);
    }
    if (session.revoked_at) throw new AppError(ErrorCode.AUTH_TOKEN_INVALID);
    if (!isSessionActive(session, now)) throw new AppError(ErrorCode.AUTH_TOKEN_EXPIRED);

    const refresh_token = this.refreshTokens.generate();
    const refresh_token_expires_at = await this.issuer.refreshExpiry();
    const rotated = await this.sessions.rotate(session.id, {
      current_hash: hash,
      next_hash: this.refreshTokens.hash(refresh_token),
      expires_at: refresh_token_expires_at,
      used_at: now,
    });
    if (!rotated) throw new AppError(ErrorCode.AUTH_TOKEN_INVALID);

    return { ...(await this.issuer.accessToken(session.user_id, session.id)), refresh_token, refresh_token_expires_at };
  }

  private async revokeIfReused(hash: string, now: Date): Promise<void> {
    const reused = await this.sessions.findByPreviousTokenHash(hash);
    if (reused && !reused.revoked_at) await this.sessions.revoke(reused.id, now);
  }
}
