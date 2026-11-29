import { AppError, ErrorCode } from "@/errors";
import { GraphQLContext } from "@/shared/graphql";
import { FollowUsers, ListFollows } from "../application";

type ListArgs = { user_id: string; first?: number; after?: string };

const signedIn = (context: GraphQLContext): string => {
  if (!context.user) throw new AppError(ErrorCode.AUTH_TOKEN_MISSING);
  return context.user.id;
};

/** GraphQL transport for follows */
export const socialResolvers = (follows: FollowUsers, lists: ListFollows<{ id: string }>) => ({
  Query: {
    followers: (_: unknown, args: ListArgs, context: GraphQLContext) =>
      lists.execute(args.user_id, "followers", args, context.user?.id),
    following: (_: unknown, args: ListArgs, context: GraphQLContext) =>
      lists.execute(args.user_id, "following", args, context.user?.id),
  },
  Mutation: {
    follow: async (_: unknown, { user_id }: { user_id: string }, context: GraphQLContext) => {
      await follows.follow(signedIn(context), user_id);
      return true;
    },
    unfollow: async (_: unknown, { user_id }: { user_id: string }, context: GraphQLContext) => {
      await follows.unfollow(signedIn(context), user_id);
      return true;
    },
  },
});
