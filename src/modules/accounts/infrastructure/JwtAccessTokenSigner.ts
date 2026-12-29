import jwt from "jsonwebtoken";
import { AccessClaims } from "../domain";
import { AccessTokenSigner } from "../ports";

interface Payload {
  sub: string;
  sid: string;
}

/** HS256 today. Moving to RS256 (services verify with a public key) is a new adapter */
export class JwtAccessTokenSigner implements AccessTokenSigner {
  constructor(private secret: string) {}

  sign(claims: AccessClaims, expiresAt: Date): string {
    const payload: Payload = { sub: claims.user_id, sid: claims.session_id };
    return jwt.sign({ ...payload, exp: Math.floor(expiresAt.getTime() / 1000) }, this.secret, { algorithm: "HS256" });
  }

  verify(token: string): AccessClaims | null {
    try {
      const payload = jwt.verify(token, this.secret, { algorithms: ["HS256"] }) as Partial<Payload>;
      if (typeof payload.sub !== "string" || typeof payload.sid !== "string") return null;
      return { user_id: payload.sub, session_id: payload.sid };
    } catch {
      return null;
    }
  }
}
