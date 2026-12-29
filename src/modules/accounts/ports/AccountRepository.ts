import { Account, AccountSummary, AccountWithPassword } from "../domain";

export interface CreateAccountData {
  email: string;
  username: string;
  display_name: string;
  password_hash: string;
}

/** Reads and writes the users table; only this module touches it */
export interface AccountRepository {
  findById(id: string): Promise<Account | null>;
  findByEmail(email: string): Promise<Account | null>;
  summaries(ids: string[]): Promise<AccountSummary[]>;
  idsByUsernames(usernames: string[]): Promise<Map<string, string>>;
  markEmailVerified(id: string): Promise<void>;
  /** Their profile row as stored, or null before they have one */
  profileOf(userId: string): Promise<Record<string, unknown> | null>;
  /** Suspends (a time) or lifts (null); false when there's no such account */
  setSuspended(id: string, at: Date | null): Promise<boolean>;
  updatePasswordHash(id: string, passwordHash: string): Promise<void>;
  findByEmailWithPassword(email: string): Promise<AccountWithPassword | null>;
  findPasswordHash(id: string): Promise<string | null>;
  existsWithEmailOrUsername(email: string, username: string): Promise<boolean>;
  create(data: CreateAccountData): Promise<Account>;
}
