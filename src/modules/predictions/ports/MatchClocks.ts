import { MatchClock } from "../domain";

/** When a match kicks off and whether it has; the matches module provides it */
export interface MatchClocks {
  clock(matchId: string): Promise<MatchClock | null>;
}
