import { randomUUID } from "crypto";
import { EventMap, EventName } from "./EventMap";

/** One published fact: what happened, when, and its data */
export interface DomainEvent<N extends EventName = EventName> {
  id: string;
  name: N;
  occurred_at: string;
  payload: EventMap[N];
}

export const createEvent = <N extends EventName>(name: N, payload: EventMap[N]): DomainEvent<N> => ({
  id: randomUUID(),
  name,
  occurred_at: new Date().toISOString(),
  payload,
});
