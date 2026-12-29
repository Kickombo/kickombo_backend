import { RealtimeHub } from "@/shared/realtime";
import { ReadMatches, matchEventsTopic, matchTopic } from "../application";
import { MatchStatus, MatchView } from "../domain";

type ListArgs = { status: MatchStatus; competition_id?: string; team_id?: string; first?: number; after?: string };

/** GraphQL transport for matches */
export const matchResolvers = (read: ReadMatches, hub: RealtimeHub) => ({
  Query: {
    matches: (_: unknown, args: ListArgs) =>
      read.list({ status: args.status, competition_id: args.competition_id, team_id: args.team_id }, args),
    match: (_: unknown, { id }: { id: string }) => read.byId(id),
    searchTeams: (_: unknown, args: { query: string; first?: number }) => read.searchTeams(args.query, args.first),
  },
  Match: {
    events: (match: MatchView) => read.events(match.id),
  },
  Subscription: {
    matchUpdated: {
      subscribe: (_: unknown, { match_id }: { match_id: string }) => hub.iterator(matchTopic(match_id)),
      resolve: (match: MatchView) => match,
    },
    matchEventAdded: {
      subscribe: (_: unknown, { match_id }: { match_id: string }) => hub.iterator(matchEventsTopic(match_id)),
      resolve: (event: unknown) => event,
    },
  },
});
