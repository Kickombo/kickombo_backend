/** Who wrote a kick that still exists (kicks module) */
export interface KickAuthors {
  authorOf(kickId: string): Promise<string | null>;
}

/** Whether a person exists (accounts module) */
export interface People {
  summaries(ids: string[]): Promise<{ id: string }[]>;
}

/** What an actioned report does: remove the kick, or suspend the person (decision S4) */
export interface Enforcement {
  removeKick(authorId: string, kickId: string): Promise<void>;
  suspend(userId: string): Promise<boolean>;
  lift(userId: string): Promise<boolean>;
}
