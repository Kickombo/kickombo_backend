import { AppError, ErrorCode } from "@/errors";
import { GraphQLContext } from "@/shared/graphql";
import { BlockUsers, FollowUsers, ListFollows } from "../application";
import { BlockRepository, FollowRepository } from "../ports";

type ListArgs = { user_id: string; first?: number; after?: string };

const signedIn = (context: GraphQLContext): string => {
  if (!context.user) throw new AppError(ErrorCode.AUTH_TOKEN_MISSING);
  return context.user.id;
};

type UserArgs = { user_id: string };

/** Whether the viewer blocked or muted this person; null when signed out or on your own profile */
const viewerSees = (blocks: BlockRepository, kind: "blocked" | "muted") => async (profile: { id: string }, _: unknown, context: GraphQLContext) =>
  context.user && context.user.id !== profile.id ? (await blocks.blockedAndMutedBy(context.user.id, [profile.id]))[kind].has(profile.id) : null;

/** Runs a person-to-person action for the signed-in viewer and answers true */
const act = (run: (viewerId: string, userId: string) => Promise<void>) => async (_: unknown, { user_id }: UserArgs, context: GraphQLContext) => {
  await run(signedIn(context), user_id);
  return true;
};

/** GraphQL transport for follows, blocks and mutes */
export const socialResolvers = (
  follows: FollowUsers,
  lists: ListFollows<{ id: string }>,
  repository: FollowRepository,
  blocking: BlockUsers,
  blocks: BlockRepository
) => ({
  Profile: {
    followers_count: async (profile: { id: string }) => (await repository.counts(profile.id)).followers,
    following_count: async (profile: { id: string }) => (await repository.counts(profile.id)).following,
    followed_by_viewer: async (profile: { id: string }, _: unknown, context: GraphQLContext) =>
      context.user && context.user.id !== profile.id ? (await repository.followedBy(context.user.id, [profile.id])).has(profile.id) : null,
    blocked_by_viewer: viewerSees(blocks, "blocked"),
    muted_by_viewer: viewerSees(blocks, "muted"),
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
    block: act((viewer, user) => blocking.block(viewer, user)),
    unblock: act((viewer, user) => blocking.unblock(viewer, user)),
    mute: act((viewer, user) => blocking.mute(viewer, user)),
    unmute: act((viewer, user) => blocking.unmute(viewer, user)),
  },
});
