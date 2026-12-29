import { createHash, randomBytes } from "crypto";
import { RefreshTokenFactory } from "../ports";

/** 256 random bits, URL-safe; stored as a SHA-256 hash (no salt needed for random tokens) */
export class CryptoRefreshTokenFactory implements RefreshTokenFactory {
  generate(): string {
    return randomBytes(32).toString("base64url");
  }

  hash(token: string): string {
    return createHash("sha256").update(token).digest("hex");
  }
}
