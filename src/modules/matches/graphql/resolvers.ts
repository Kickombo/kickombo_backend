import { ReadMatches } from "../application";
import { MatchStatus, MatchView } from "../domain";

type ListArgs = { status: MatchStatus; competition_id?: string; team_id?: string; first?: number; after?: string };

/** GraphQL transport for matches */
export const matchResolvers = (read: ReadMatches) => ({
  Query: {
    matches: (_: unknown, args: ListArgs) =>
      read.list({ status: args.status, competition_id: args.competition_id, team_id: args.team_id }, args),
    match: (_: unknown, { id }: { id: string }) => read.byId(id),
  },
  Match: {
    events: (match: MatchView) => read.events(match.id),
  },
});
