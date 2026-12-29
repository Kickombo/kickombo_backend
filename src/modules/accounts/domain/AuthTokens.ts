/** What sign-in, registration and refresh hand back to the client */
export interface AuthTokens {
  access_token: string;
  access_token_expires_at: Date;
  refresh_token: string;
  refresh_token_expires_at: Date;
}

/** What an access token proves: who, and from which session */
export interface AccessClaims {
  user_id: string;
  session_id: string;
}
