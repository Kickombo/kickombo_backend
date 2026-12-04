import { Logger } from "pino";
import { Client, Pool } from "pg";
import { t } from "@/messages";
import { createEvent, DomainEvent } from "./DomainEvent";
import { EventBus, EventHandler, Unsubscribe } from "./EventBus";
import { EventClaims } from "./EventClaims";
import { EventMap, EventName } from "./EventMap";
import { HandlerRegistry } from "./HandlerRegistry";

const CHANNEL = "kickombo_events";

/**
 * Carries events between processes (API processes, servers and the match worker)
 * over Postgres LISTEN/NOTIFY: no new infrastructure, and the same EventBus port,
 * so publishers and handlers don't change (docs/rules/0003, "moving a module out").
 * Every process receives every event, its own included: `subscribe` handlers run
 * in each, `handleOnce` handlers only in the process that claims the event first.
 * Payloads are small, well under Postgres' 8000-byte notification limit.
 */
export class PostgresEventBus implements EventBus {
  private handlers = new HandlerRegistry();
  private listener: Client | null = null;

  constructor(private pool: Pool, private connectionString: string, private claims: EventClaims, private log: Pick<Logger, "error">) {}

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
    return this.handlers.everywhere(name, handler);
  }

  handleOnce<N extends EventName>(name: N, key: string, handler: EventHandler<N>): Unsubscribe {
    return this.handlers.once(name, key, handler);
  }

  private async deliver(raw: string | undefined): Promise<void> {
    if (!raw) return;
    const event = JSON.parse(raw) as DomainEvent;
    const runs = [
      ...this.handlers.everywhereFor(event.name).map(async (handler) => handler(event)),
      ...this.handlers.onceFor(event.name).map(async ([key, handler]) => {
        if (await this.claims.claim(event.id, key)) await handler(event);
      }),
    ];
    const results = await Promise.allSettled(runs);
    results.forEach((result) => {
      if (result.status === "rejected") this.log.error({ err: result.reason, event }, t("log.EVENT_HANDLER_FAILED", { name: event.name }));
    });
  }
}
