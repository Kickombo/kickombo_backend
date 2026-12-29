import { KickAuthor, KickMediaView } from "../domain";

/** Files on kicks; the media module provides it */
export interface KickMedia {
  check(uploaderId: string, ids: string[]): Promise<unknown[]>;
  attach(kickId: string, ids: string[]): Promise<void>;
  forKicks(kickIds: string[]): Promise<Map<string, KickMediaView[]>>;
}

/** People; the accounts module provides it */
export interface People {
  summaries(ids: string[]): Promise<KickAuthor[]>;
  idsByUsernames(usernames: string[]): Promise<Map<string, string>>;
}

/** Matches; the matches module provides it (a temporary adapter until it exists) */
export interface MatchLookup {
  exists(matchId: string): Promise<boolean>;
}
