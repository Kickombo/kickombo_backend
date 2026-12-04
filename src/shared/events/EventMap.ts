/**
 * Every event a module publishes, by name. Each module adds its own entries
 * with declaration merging in its contract (`index.ts`):
 *
 *   declare module "@/shared/events" {
 *     interface EventMap { "accounts.AccountDeleted": { user_id: string } }
 *   }
 *
 * Payloads are plain, serialisable data (ids, strings, numbers, ISO dates),
 * never Prisma objects, so an event can later travel over a message broker.
 */
export interface EventMap {}

export type EventName = keyof EventMap & string;
