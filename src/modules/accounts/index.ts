// Public contract of the accounts module: import only from here (docs/rules/0003).
import "./events";

export { createAccountsModule } from "./module";
export type { AccountsDependencies, AccountsModule } from "./module";
export type { AccountEraser } from "./ports";
export type { Authenticated } from "./application";
export type { Account, AccountSummary, Role, Tier, Verification } from "./domain";
export { Membership } from "./domain";
export { ACCOUNT_SETTINGS, PROFILE_SETTINGS } from "./application";
