import { DomainEvent } from "./DomainEvent";
import { EventHandler, Unsubscribe } from "./EventBus";
import { EventName } from "./EventMap";

type AnyHandler = (event: DomainEvent) => Promise<void> | void;

/** The handlers of one process, by event: those for every process, and the once-only ones by their work key */
export class HandlerRegistry {
  private all = new Map<EventName, Set<AnyHandler>>();
  private single = new Map<EventName, Map<string, AnyHandler>>();

  everywhere<N extends EventName>(name: N, handler: EventHandler<N>): Unsubscribe {
    const set = this.all.get(name) ?? new Set<AnyHandler>();
    set.add(handler as AnyHandler);
    this.all.set(name, set);
    return () => set.delete(handler as AnyHandler);
  }

  /** One handler per key and event: registering a key again replaces it (a module set up twice still does its work once) */
  once<N extends EventName>(name: N, key: string, handler: EventHandler<N>): Unsubscribe {
    const map = this.single.get(name) ?? new Map<string, AnyHandler>();
    map.set(key, handler as AnyHandler);
    this.single.set(name, map);
    return () => {
      if (map.get(key) === handler) map.delete(key);
    };
  }

  everywhereFor(name: EventName): AnyHandler[] {
    return [...(this.all.get(name) ?? [])];
  }

  onceFor(name: EventName): [string, AnyHandler][] {
    return [...(this.single.get(name) ?? [])];
  }
}
