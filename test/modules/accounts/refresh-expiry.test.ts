import { describe, expect, it } from "vitest";
import { AppError, ErrorCode } from "@/errors";
import { RefreshSession, SessionIssuer } from "@/modules/accounts/application";
import { CryptoRefreshTokenFactory, JwtAccessTokenSigner } from "@/modules/accounts/infrastructure";
import { Session } from "@/modules/accounts/domain";
import { SessionRepository } from "@/modules/accounts/ports";
import { FixedSettings } from "@/shared/settings";

// Tests may look inside the module; production code may not (docs/rules/0003)
const DAY = 24 * 60 * 60 * 1000;

class FixedClock {
  constructor(public time: Date) {}
  now() {
    return this.time;
  }
}

const tokens = new CryptoRefreshTokenFactory();

const sessionsWith = (session: Session, hash: string): SessionRepository => ({
  create: async () => session,
  findById: async () => session,
  findByTokenHash: async (h) => (h === hash ? session : null),
  findByPreviousTokenHash: async () => null,
  rotate: async () => true,
  revoke: async () => undefined,
  revokeAllForUser: async () => undefined,
  listActive: async () => [session],
});

describe("RefreshSession expiry", () => {
  it("refuses a refresh token after its session expired", async () => {
    const start = new Date("2026-01-01T00:00:00Z");
    const clock = new FixedClock(start);
    const refreshToken = tokens.generate();
    const session: Session = {
      id: "s1", user_id: "u1", user_agent: null, revoked_at: null, last_used_at: null,
      created_at: start, expires_at: new Date(start.getTime() + 30 * DAY),
    };
    const sessions = sessionsWith(session, tokens.hash(refreshToken));
    const issuer = new SessionIssuer(sessions, new JwtAccessTokenSigner("s"), tokens, clock, new FixedSettings());
    const refresh = new RefreshSession(sessions, tokens, issuer, clock);

    clock.time = new Date(start.getTime() + 29 * DAY);
    await expect(refresh.execute(refreshToken)).resolves.toHaveProperty("access_token");

    clock.time = new Date(start.getTime() + 31 * DAY);
    const error = await refresh.execute(refreshToken).catch((e) => e);
    expect(error).toBeInstanceOf(AppError);
    expect((error as AppError).code).toBe(ErrorCode.AUTH_TOKEN_EXPIRED);
  });

  it("access tokens stop working when they expire", () => {
    const signer = new JwtAccessTokenSigner("s");
    const past = signer.sign({ user_id: "u1", session_id: "s1" }, new Date(Date.now() - 1000));
    const future = signer.sign({ user_id: "u1", session_id: "s1" }, new Date(Date.now() + 60_000));
    expect(signer.verify(past)).toBeNull();
    expect(signer.verify(future)).toEqual({ user_id: "u1", session_id: "s1" });
    expect(new JwtAccessTokenSigner("other").verify(future)).toBeNull();
  });
});
