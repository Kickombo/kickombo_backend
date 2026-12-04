import { AppError, ErrorCode } from "@/errors";
import { BatchLoader, GraphQLContext } from "@/shared/graphql";
import { RecordViews } from "../application";
import { ViewRepository } from "../ports";

/** GraphQL transport for view counts */
export const viewResolvers = (record: RecordViews, views: ViewRepository) => {
  const counts = new BatchLoader((ids: string[]) => views.counts(ids));
  return {
    Kick: {
      view_count: async (kick: { id: string }) => (await counts.load(kick.id)) ?? 0,
    },
    Mutation: {
      recordViews: (_: unknown, { kick_ids }: { kick_ids: string[] }, context: GraphQLContext) => {
        if (!context.user) throw new AppError(ErrorCode.AUTH_TOKEN_MISSING);
        return record.execute(context.user.id, kick_ids);
      },
    },
  };
};
