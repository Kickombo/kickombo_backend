import { Logger } from "pino";
import { t } from "@/messages";
import { createEvent, DomainEvent } from "./DomainEvent";
import { EventBus, EventHandler, Unsubscribe } from "./EventBus";
import { EventMap, EventName } from "./EventMap";

type AnyHandler = (event: DomainEvent) => Promise<void> | void;

/**
 * Delivers events to handlers in this process. Like a broker, a failing
 * handler never fails the publisher or the other handlers; it is logged.
 */
export class InMemoryEventBus implements EventBus {
  private handlers = new Map<EventName, Set<AnyHandler>>();

  constructor(private log: Pick<Logger, "error">) {}

  async publish<N extends EventName>(name: N, payload: EventMap[N]): Promise<void> {
    const event = createEvent(name, payload);
    const handlers = [...(this.handlers.get(name) ?? [])];
    const results = await Promise.allSettled(handlers.map(async (handler) => handler(event as DomainEvent)));

    results.forEach((result) => {
      if (result.status === "rejected") {
        this.log.error({ err: result.reason, event }, t("log.EVENT_HANDLER_FAILED", { name }));
      }
    });
  }

  subscribe<N extends EventName>(name: N, handler: EventHandler<N>): Unsubscribe {
    const set = this.handlers.get(name) ?? new Set<AnyHandler>();
    set.add(handler as AnyHandler);
    this.handlers.set(name, set);
    return () => set.delete(handler as AnyHandler);
  }
}
