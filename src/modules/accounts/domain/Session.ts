/** One signed-in device */
export interface Session {
  id: string;
  user_id: string;
  user_agent: string | null;
  expires_at: Date;
  revoked_at: Date | null;
  last_used_at: Date | null;
  created_at: Date;
}

export const isSessionActive = (session: Session, now: Date): boolean =>
  session.revoked_at === null && session.expires_at > now;
