import { AuthUser } from "@/interfaces";
import { Membership } from "@/modules/accounts";

export const User = {
  is_premium: (user: AuthUser) => Membership.isPremium(user),
  is_verified: (user: AuthUser) => Membership.isVerified(user),
  premium_until: (user: AuthUser) => user.premium_until?.toISOString() ?? null,
  created_at: (user: AuthUser) => user.created_at.toISOString(),
  updated_at: (user: AuthUser) => user.updated_at.toISOString(),
};
