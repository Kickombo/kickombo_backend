import { Logger } from "pino";
import { Client, Pool } from "pg";
import { t } from "@/messages";
import { createEvent, DomainEvent } from "./DomainEvent";
import { EventBus, EventHandler, Unsubscribe } from "./EventBus";
import { EventMap, EventName } from "./EventMap";

const CHANNEL = "kickombo_events";
type AnyHandler = (event: DomainEvent) => Promise<void> | void;

/**
 * Carries events between processes (the API and the match worker) over
 * Postgres LISTEN/NOTIFY: no new infrastructure, and the same EventBus port,
 * so publishers and handlers don't change (docs/rules/0003, "moving a module out").
 * Every process receives every event, its own included, and runs its local handlers.
 * Payloads are small (ids), well under Postgres' 8000-byte notification limit.
 */
export class PostgresEventBus implements EventBus {
  private handlers = new Map<EventName, Set<AnyHandler>>();
  private listener: Client | null = null;

  constructor(private pool: Pool, private connectionString: string, private log: Pick<Logger, "error">) {}

  /** Opens the listening connection; call once at start-up */
  async connect(): Promise<void> {
    this.listener = new Client({ connectionString: this.connectionString });
    await this.listener.connect();
    this.listener.on("notification", (message) => void this.deliver(message.payload));
    await this.listener.query(`LISTEN ${CHANNEL}`);
  }

  async close(): Promise<void> {
    await this.listener?.end();
    this.listener = null;
  }

  async publish<N extends EventName>(name: N, payload: EventMap[N]): Promise<void> {
    await this.pool.query("SELECT pg_notify($1, $2)", [CHANNEL, JSON.stringify(createEvent(name, payload))]);
  }

  subscribe<N extends EventName>(name: N, handler: EventHandler<N>): Unsubscribe {
    const set = this.handlers.get(name) ?? new Set<AnyHandler>();
    set.add(handler as AnyHandler);
    this.handlers.set(name, set);
    return () => set.delete(handler as AnyHandler);
  }

  private async deliver(raw: string | undefined): Promise<void> {
    if (!raw) return;
    const event = JSON.parse(raw) as DomainEvent;
    const results = await Promise.allSettled([...(this.handlers.get(event.name) ?? [])].map(async (handler) => handler(event)));
    results.forEach((result) => {
      if (result.status === "rejected") this.log.error({ err: result.reason, event }, t("log.EVENT_HANDLER_FAILED", { name: event.name }));
    });
  }
}
