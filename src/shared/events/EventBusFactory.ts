import { Logger } from "pino";
import { Pool } from "pg";
import { EventBus } from "./EventBus";
import { PostgresEventClaims } from "./EventClaims";
import { InMemoryEventBus } from "./InMemoryEventBus";
import { PostgresEventBus } from "./PostgresEventBus";

export interface EventBusHandle {
  bus: EventBus;
  close: () => Promise<void>;
}

/** The configured event bus, connected and ready: Postgres across processes, or in memory */
export class EventBusFactory {
  static async create(kind: "postgres" | "memory", databaseUrl: string, log: Pick<Logger, "error">): Promise<EventBusHandle> {
    if (kind === "memory") return { bus: new InMemoryEventBus(log), close: async () => undefined };
    // Publishing and claiming once-only work; a few connections, separate from the app's pool
    const pool = new Pool({ connectionString: databaseUrl, max: 4 });
    const bus = new PostgresEventBus(pool, databaseUrl, new PostgresEventClaims(pool), log);
    await bus.connect();
    return { bus, close: async () => { await bus.close(); await pool.end(); } };
  }
}
