import { AppError, ErrorCode } from "@/errors";
import { RateAction } from "./RateRules";

/**
 * Counts an action for someone (a person's id, or an address when signed out)
 * and refuses it with RATE_LIMITED when they're over the limit.
 */
export interface Throttle {
  check(action: RateAction, subject: string): Promise<void>;
}

export const rateLimited = (retryAfterSeconds: number) =>
  new AppError(ErrorCode.RATE_LIMITED, { details: { retry_after_seconds: retryAfterSeconds } });

/** No limits: tests that aren't about limits, and scripts */
export class UnlimitedThrottle implements Throttle {
  async check(): Promise<void> {}
}
