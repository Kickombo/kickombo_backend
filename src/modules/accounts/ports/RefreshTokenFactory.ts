/** Opaque refresh tokens: only their hash is stored */
export interface RefreshTokenFactory {
  generate(): string;
  hash(token: string): string;
}
