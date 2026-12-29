import { AppError, ErrorCode } from "@/errors";
import { BatchLoader, GraphQLContext } from "@/shared/graphql";
import { EditProfile, ReadProfile } from "../application";
import { Account, Membership, ProfileEdit, ProfileView } from "../domain";
import { TeamCatalog } from "../ports";

const signedIn = (context: GraphQLContext): string => {
  if (!context.user) throw new AppError(ErrorCode.AUTH_TOKEN_MISSING);
  return context.user.id;
};

/** GraphQL transport for profiles */
export const accountResolvers = (read: ReadProfile, edit: EditProfile, teams: TeamCatalog) => {
  const teamLoader = new BatchLoader(async (ids: string[]) => new Map((await teams.byIds(ids)).map((t) => [t.id, t])));

  return {
    User: {
      is_premium: (user: Account) => Membership.isPremium(user),
      is_verified: (user: Account) => Membership.isVerified(user),
      premium_until: (user: Account) => user.premium_until?.toISOString() ?? null,
      created_at: (user: Account) => user.created_at.toISOString(),
      updated_at: (user: Account) => user.updated_at.toISOString(),
    },
    Profile: {
      favourite_teams: async (profile: ProfileView) =>
        (await Promise.all(profile.favourite_team_ids.map((id) => teamLoader.load(id)))).filter(Boolean),
      is_me: (profile: ProfileView, _: unknown, context: GraphQLContext) => context.user?.id === profile.id,
    },
    Query: {
      me: (_: unknown, __: unknown, context: GraphQLContext) => context.user ?? null,
      profile: (_: unknown, { username }: { username: string }, context: GraphQLContext) => read.byUsername(username, context.user?.id),
    },
    Mutation: {
      updateProfile: (_: unknown, { input }: { input: ProfileEdit }, context: GraphQLContext) => edit.update(signedIn(context), input),
      setAvatar: (_: unknown, { media_id }: { media_id: string }, context: GraphQLContext) => edit.setImage(signedIn(context), "avatar", media_id),
      setCover: (_: unknown, { media_id }: { media_id: string }, context: GraphQLContext) => edit.setImage(signedIn(context), "cover", media_id),
      setFavouriteTeams: (_: unknown, { team_ids }: { team_ids: string[] }, context: GraphQLContext) =>
        edit.setFavouriteTeams(signedIn(context), team_ids),
    },
  };
};
