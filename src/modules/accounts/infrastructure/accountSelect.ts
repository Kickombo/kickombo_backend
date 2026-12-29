// The users columns that make up an Account; never the password
export const ACCOUNT_SELECT = {
  id: true,
  email: true,
  username: true,
  display_name: true,
  role: true,
  tier: true,
  premium_until: true,
  verification: true,
  email_verified: true,
  credibility_score: true,
  prediction_points: true,
  suspended_at: true,
  created_at: true,
  updated_at: true,
} as const;
