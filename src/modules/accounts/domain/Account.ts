// Plain types only: no Prisma here, so the domain can move with the module.
export type Role = "ADMIN" | "MODERATOR" | "USER";
export type Tier = "REGULAR" | "PREMIUM";
export type Verification = "ANALYST" | "JOURNALIST" | "SCOUT" | "CLUB" | "PLAYER";

/** A signed-in or looked-up user, as other code sees it; never the password hash */
export interface Account {
  id: string;
  email: string;
  username: string;
  display_name: string;
  role: Role;
  tier: Tier;
  premium_until: Date | null;
  verification: Verification | null;
  email_verified: boolean;
  credibility_score: number; // owned by predictions; read-only here
  prediction_points: number; // owned by predictions; read-only here
  /** Set while moderation has the account suspended (safety S4) */
  suspended_at: Date | null;
  created_at: Date;
  updated_at: Date;
}

/** An account plus its password hash, for credential checks inside this module only */
export interface AccountWithPassword extends Account {
  password_hash: string;
}
