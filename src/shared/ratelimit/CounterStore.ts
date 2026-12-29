/** Counts hits per key and window; shared by every server */
export interface CounterStore {
  /** Adds one hit and returns the window's total */
  hit(key: string, windowStart: Date): Promise<number>;
  /** Drops windows that ended before `before` */
  clearBefore(before: Date): Promise<void>;
}
