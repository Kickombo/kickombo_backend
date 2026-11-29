import { AccountSummary } from "../domain";
import { AccountRepository } from "../ports";

/** How other modules look people up: summaries to show, ids behind @usernames */
export class AccountDirectory {
  constructor(private accounts: AccountRepository) {}

  summaries(ids: string[]): Promise<AccountSummary[]> {
    return this.accounts.summaries([...new Set(ids)]);
  }

  /** Lower-case username to id, for the usernames that exist */
  idsByUsernames(usernames: string[]): Promise<Map<string, string>> {
    return this.accounts.idsByUsernames([...new Set(usernames.map((u) => u.toLowerCase()))]);
  }
}
