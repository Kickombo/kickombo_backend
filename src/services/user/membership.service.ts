import { Tier, User } from "@/prisma/generated/client";

type MembershipFields = Pick<User, "tier" | "premium_until" | "verification">;

/**
 * Answers plan and badge questions in one place, so "is this user premium?"
 * never gets re-implemented with a forgotten expiry check.
 */
export class MembershipService {
  // PREMIUM with no end date counts as premium until it is changed
  isPremium(user: MembershipFields, now: Date = new Date()): boolean {
    if (user.tier !== Tier.PREMIUM) return false;
    return user.premium_until === null || user.premium_until > now;
  }

  isVerified(user: MembershipFields): boolean {
    return user.verification !== null;
  }

  // Adds the computed flags clients use to pick badges
  present<T extends MembershipFields>(user: T): T & { is_premium: boolean; is_verified: boolean } {
    return { ...user, is_premium: this.isPremium(user), is_verified: this.isVerified(user) };
  }
}
