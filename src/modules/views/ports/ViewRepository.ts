/** Who saw which kick on which day, and the totals */
export interface ViewRepository {
  /**
   * Counts each kick once for this person and day, skipping their own and
   * deleted kicks; returns how many were new
   */
  record(viewerId: string, kickIds: string[], day: string): Promise<number>;
  /** Drops the daily rows before `day` (the totals stay) */
  clearBefore(day: string): Promise<void>;
  counts(kickIds: string[]): Promise<Map<string, number>>;
}
