import { Pool } from "pg";

/** Decides which process does an event's once-only work: the first to claim it */
export interface EventClaims {
  claim(eventId: string, key: string): Promise<boolean>;
}

const KEEP_HOURS = 24;
const PRUNE_EVERY = 500;

/**
 * Claims in Postgres, shared by every process and server. A claim is one row,
 * (event, work), inserted once; whoever inserts it does the work. Old claims are
 * cleared now and then (an event is delivered within moments, so a day is plenty).
 */
export class PostgresEventClaims implements EventClaims {
  private sincePrune = 0;

  constructor(private pool: Pool) {}

  async claim(eventId: string, key: string): Promise<boolean> {
    const { rowCount } = await this.pool.query(
      "INSERT INTO event_claims (event_id, handler) VALUES ($1, $2) ON CONFLICT DO NOTHING", [eventId, key]);
    if (++this.sincePrune >= PRUNE_EVERY) {
      this.sincePrune = 0;
      await this.pool.query(`DELETE FROM event_claims WHERE claimed_at < now() - interval '${KEEP_HOURS} hours'`);
    }
    return rowCount === 1;
  }
}
