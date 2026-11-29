/**
 * Removes an account and everything that belongs to it, keeping other
 * people's counters (followers, replies, reactions, prediction tallies) right.
 * Implemented outside this module because that data belongs to other domains;
 * when they become modules, each erases its own part.
 */
export interface AccountEraser {
  erase(userId: string): Promise<void>;
}
