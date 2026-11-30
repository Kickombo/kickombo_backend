// Events this module publishes. Payloads are plain data so they can cross a broker later.
declare module "@/shared/events" {
  interface EventMap {
    "accounts.AccountRegistered": { user_id: string; email: string; display_name: string; locale: string };
    "accounts.EmailVerified": { user_id: string };
    "accounts.PasswordReset": { user_id: string };
    "accounts.AccountDeleted": { user_id: string };
    "accounts.AccountSuspended": { user_id: string };
    "accounts.ProfileImageReplaced": { user_id: string; previous_url: string };
  }
}

export {};
