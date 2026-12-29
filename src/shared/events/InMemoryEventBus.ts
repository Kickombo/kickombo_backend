import { Logger } from "pino";
import { t } from "@/messages";
import { createEvent, DomainEvent } from "./DomainEvent";
import { EventBus, EventHandler, Unsubscribe } from "./EventBus";
import { EventMap, EventName } from "./EventMap";
import { HandlerRegistry } from "./HandlerRegistry";

/**
 * Delivers events to handlers in this process. Like a broker, a failing
 * handler never fails the publisher or the other handlers; it is logged.
 * There is only one process, so once-only handlers simply run once.
 */
export class InMemoryEventBus implements EventBus {
  private handlers = new HandlerRegistry();

  constructor(private log: Pick<Logger, "error">) {}

  async publish<N extends EventName>(name: N, payload: EventMap[N]): Promise<void> {
    const event = createEvent(name, payload) as DomainEvent;
    const handlers = [...this.handlers.everywhereFor(name), ...this.handlers.onceFor(name).map(([, handler]) => handler)];
    const results = await Promise.allSettled(handlers.map(async (handler) => handler(event)));

    results.forEach((result) => {
      if (result.status === "rejected") {
        this.log.error({ err: result.reason, event }, t("log.EVENT_HANDLER_FAILED", { name }));
      }
    });
  }

  subscribe<N extends EventName>(name: N, handler: EventHandler<N>): Unsubscribe {
    return this.handlers.everywhere(name, handler);
  }

  handleOnce<N extends EventName>(name: N, key: string, handler: EventHandler<N>): Unsubscribe {
    return this.handlers.once(name, key, handler);
  }
}
