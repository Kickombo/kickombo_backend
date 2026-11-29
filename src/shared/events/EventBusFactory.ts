import { Logger } from "pino";
import { Pool } from "pg";
import { EventBus } from "./EventBus";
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
    const pool = new Pool({ connectionString: databaseUrl, max: 2 });
    const bus = new PostgresEventBus(pool, databaseUrl, log);
    await bus.connect();
    return { bus, close: async () => { await bus.close(); await pool.end(); } };
  }
}
