import { Verification } from "./Account";

/** What other modules show about a person next to their content */
export interface AccountSummary {
  id: string;
  username: string;
  display_name: string;
  avatar_url: string | null;
  verification: Verification | null;
  is_verified: boolean;
  is_premium: boolean;
  credibility_score: number;
}
