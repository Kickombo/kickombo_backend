import { CodePurpose, StoredCode } from "../domain";

export interface CreateCodeData {
  user_id: string;
  purpose: CodePurpose;
  code_hash: string;
  expires_at: Date;
}

/** Reads and writes the verification_codes table */
export interface CodeRepository {
  create(data: CreateCodeData): Promise<void>;
  /** The newest unused, unexpired code, if any */
  findActive(userId: string, purpose: CodePurpose, now: Date): Promise<StoredCode | null>;
  /** When the last code for this purpose was issued, used or not */
  lastIssuedAt(userId: string, purpose: CodePurpose): Promise<Date | null>;
  /** Adds a wrong guess and returns the new count */
  recordFailedAttempt(id: string): Promise<number>;
  markUsed(id: string): Promise<void>;
  /** Marks every unused code for this purpose as used */
  voidAll(userId: string, purpose: CodePurpose): Promise<void>;
}
