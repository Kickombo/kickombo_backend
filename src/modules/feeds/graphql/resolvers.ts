import { AppError, ErrorCode } from "@/errors";
import { GraphQLContext } from "@/shared/graphql";
import { GetFeed } from "../application";
import { FeedKind, ProfileTab } from "../domain";

type PageArgs = { first?: number; after?: string };

/** GraphQL transport for feeds */
export const feedResolvers = (feeds: GetFeed<{ id: string }, { id: string }>) => ({
  Query: {
    feed: (_: unknown, args: PageArgs & { kind: FeedKind }, context: GraphQLContext) => {
      if (args.kind !== "LIVE" && !context.user) throw new AppError(ErrorCode.AUTH_TOKEN_MISSING);
      return feeds.feed(args.kind, context.user?.id ?? null, args);
    },
    matchThread: (_: unknown, args: PageArgs & { match_id: string }, context: GraphQLContext) =>
      feeds.matchThread(args.match_id, context.user?.id ?? null, args),
    userKicks: (_: unknown, args: PageArgs & { user_id: string; tab?: ProfileTab }, context: GraphQLContext) =>
      feeds.userKicks(args.user_id, context.user?.id ?? null, args, args.tab ?? "KICKS"),
  },
});
