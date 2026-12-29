import { AccessClaims } from "../domain";

/** Signs and checks access tokens (JWT today; the algorithm is the adapter's business) */
export interface AccessTokenSigner {
  sign(claims: AccessClaims, expiresAt: Date): string;
  /** The claims, or null when the token is malformed, tampered with or expired */
  verify(token: string): AccessClaims | null;
}
