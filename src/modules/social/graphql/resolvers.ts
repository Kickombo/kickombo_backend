import { AppError, ErrorCode } from "@/errors";
import { GraphQLContext } from "@/shared/graphql";
import { FollowUsers, ListFollows } from "../application";
import { FollowRepository } from "../ports";

type ListArgs = { user_id: string; first?: number; after?: string };

const signedIn = (context: GraphQLContext): string => {
  if (!context.user) throw new AppError(ErrorCode.AUTH_TOKEN_MISSING);
  return context.user.id;
};

/** GraphQL transport for follows */
export const socialResolvers = (follows: FollowUsers, lists: ListFollows<{ id: string }>, repository: FollowRepository) => ({
  Profile: {
    followers_count: async (profile: { id: string }) => (await repository.counts(profile.id)).followers,
    following_count: async (profile: { id: string }) => (await repository.counts(profile.id)).following,
    followed_by_viewer: async (profile: { id: string }, _: unknown, context: GraphQLContext) =>
      context.user && context.user.id !== profile.id ? (await repository.followedBy(context.user.id, [profile.id])).has(profile.id) : null,
  },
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
