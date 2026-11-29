// Events this module publishes. Payloads are plain data so they can cross a broker later.
declare module "@/shared/events" {
  interface EventMap {
    "accounts.AccountRegistered": { user_id: string; email: string; display_name: string };
  }
}

export {};
