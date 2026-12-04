import { DomainEvent } from "./DomainEvent";
import { EventMap, EventName } from "./EventMap";

export type EventHandler<N extends EventName> = (event: DomainEvent<N>) => Promise<void> | void;
export type Unsubscribe = () => void;

/**
 * The port modules use to tell each other what happened. The in-memory
 * adapter runs in this process; a broker adapter can replace it when a
 * module moves to its own service, with no change to publishers or handlers.
 *
 * Two ways to listen, because the app can run as several processes or servers:
 * - `subscribe`: runs in **every** process. Only for work about this process's own
 *   open connections (live pushes), which each process must do for its own people.
 * - `handleOnce`: runs **once per event** across all processes. For anything that
 *   changes data or reaches the outside (emails, records, settling): `key` names
 *   the work, so two handlers of one event are claimed separately.
 */
export interface EventBus {
  publish<N extends EventName>(name: N, payload: EventMap[N]): Promise<void>;
  subscribe<N extends EventName>(name: N, handler: EventHandler<N>): Unsubscribe;
  handleOnce<N extends EventName>(name: N, key: string, handler: EventHandler<N>): Unsubscribe;
}
