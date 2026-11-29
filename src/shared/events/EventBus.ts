import { DomainEvent } from "./DomainEvent";
import { EventMap, EventName } from "./EventMap";

export type EventHandler<N extends EventName> = (event: DomainEvent<N>) => Promise<void> | void;
export type Unsubscribe = () => void;

/**
 * The port modules use to tell each other what happened. The in-memory
 * adapter runs in this process; a broker adapter can replace it when a
 * module moves to its own service, with no change to publishers or handlers.
 */
export interface EventBus {
  publish<N extends EventName>(name: N, payload: EventMap[N]): Promise<void>;
  subscribe<N extends EventName>(name: N, handler: EventHandler<N>): Unsubscribe;
}
