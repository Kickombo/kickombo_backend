/** What a one-time code is for; maps to VerificationType in the database */
export type CodePurpose = "EMAIL" | "PASSWORD";

export interface StoredCode {
  id: string;
  code_hash: string;
  attempts: number;
  expires_at: Date;
  created_at: Date;
}
