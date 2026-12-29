import { Session } from "../domain";

export interface CreateSessionData {
  user_id: string;
  refresh_token_hash: string;
  user_agent: string | null;
  expires_at: Date;
}

export interface RotateSessionData {
  current_hash: string;
  next_hash: string;
  expires_at: Date;
  used_at: Date;
}

/** Reads and writes the sessions table */
export interface SessionRepository {
  create(data: CreateSessionData): Promise<Session>;
  findById(id: string): Promise<Session | null>;
  findByTokenHash(hash: string): Promise<Session | null>;
  findByPreviousTokenHash(hash: string): Promise<Session | null>;
  /** Swaps the refresh token only if `current_hash` is still current; false when another refresh won */
  rotate(id: string, data: RotateSessionData): Promise<boolean>;
  revoke(id: string, at: Date): Promise<void>;
  revokeAllForUser(userId: string, at: Date): Promise<void>;
  listActive(userId: string, now: Date): Promise<Session[]>;
}
