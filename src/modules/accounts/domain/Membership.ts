import { Account } from "./Account";

type MembershipFields = Pick<Account, "tier" | "premium_until" | "verification">;

/**
 * Answers plan and badge questions in one place, so "is this user premium?"
 * never gets re-implemented with a forgotten expiry check.
 */
export class Membership {
  // PREMIUM with no end date counts as premium until it is changed
  static isPremium(user: MembershipFields, now: Date = new Date()): boolean {
    if (user.tier !== "PREMIUM") return false;
    return user.premium_until === null || user.premium_until > now;
  }

  static isVerified(user: MembershipFields): boolean {
    return user.verification !== null;
  }

  // Adds the computed flags clients use to pick badges
  static present<T extends MembershipFields>(user: T): T & { is_premium: boolean; is_verified: boolean } {
    return { ...user, is_premium: Membership.isPremium(user), is_verified: Membership.isVerified(user) };
  }
}
