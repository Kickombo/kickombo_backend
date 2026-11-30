import { Settings } from "@/shared/settings";
import { CounterStore } from "./CounterStore";
import { RATE_RULES, RateAction } from "./RateRules";
import { rateLimited, Throttle } from "./Throttle";

const DAY_MS = 24 * 60 * 60 * 1000;
// About one hit in this many also clears old windows, so the table stays small without a job
const CLEAN_EVERY = 500;

/** Fixed windows (e.g. each hour from the hour), with the limits read from settings */
export class SettingsThrottle implements Throttle {
  constructor(
    private counters: CounterStore,
    private settings: Settings,
    private now: () => Date = () => new Date(),
    private random: () => number = Math.random
  ) {}

  async check(action: RateAction, subject: string): Promise<void> {
    const rule = RATE_RULES[action];
    const [max, windowSeconds] = [await this.settings.get(rule.max), await this.settings.get(rule.windowSeconds)];
    const now = this.now().getTime();
    const windowMs = windowSeconds * 1000;
    const start = Math.floor(now / windowMs) * windowMs;

    const hits = await this.counters.hit(`${action}:${subject}`, new Date(start));
    if (this.random() * CLEAN_EVERY < 1) await this.counters.clearBefore(new Date(now - Math.max(windowMs, DAY_MS) * 2));
    if (hits > max) throw rateLimited(Math.ceil((start + windowMs - now) / 1000));
  }
}
