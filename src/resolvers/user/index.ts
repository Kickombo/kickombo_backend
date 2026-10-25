import { AuthUser } from "@/interfaces";
import { MembershipService } from "@/services/user";

const membership = new MembershipService();

export const User = {
  is_premium: (user: AuthUser) => membership.isPremium(user),
  is_verified: (user: AuthUser) => membership.isVerified(user),
  premium_until: (user: AuthUser) => user.premium_until?.toISOString() ?? null,
  created_at: (user: AuthUser) => user.created_at.toISOString(),
  updated_at: (user: AuthUser) => user.updated_at.toISOString(),
};
