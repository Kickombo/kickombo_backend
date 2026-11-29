import { AppError, ErrorCode } from "@/errors";
import { BatchLoader, GraphQLContext } from "@/shared/graphql";
import { Predict, ReadPredictions } from "../application";
import { LeaderboardPeriod, LeaderboardRow, Outcome, PredictionView } from "../domain";
import { MatchReader, People } from "../ports";

type PageArgs = { first?: number; after?: string };

const signedIn = (context: GraphQLContext): string => {
  if (!context.user) throw new AppError(ErrorCode.AUTH_TOKEN_MISSING);
  return context.user.id;
};

const byId = <T extends { id: string }>(rows: T[]) => new Map(rows.map((r) => [r.id, r]));

/** GraphQL transport for predictions and the leaderboard */
export const predictionResolvers = (predict: Predict, read: ReadPredictions, matches: MatchReader, people: People) => {
  const kickPredictions = new BatchLoader((kickIds: string[]) => read.byKickIds(kickIds));
  const matchLoader = new BatchLoader(async (ids: string[]) => byId(await matches.byIds(ids)));
  const userLoader = new BatchLoader(async (ids: string[]) => byId(await people.summaries(ids)));

  return {
    Match: {
      my_prediction: (match: { id: string }, _: unknown, context: GraphQLContext) =>
        context.user ? predict.mine(context.user.id, match.id) : null,
    },
    Profile: {
      prediction_stats: (profile: { id: string }) => read.profileStats(profile.id),
    },
    Kick: {
      prediction: (kick: { id: string; type: string; deleted: boolean }) =>
        kick.type === "PREDICTION" && !kick.deleted ? kickPredictions.load(kick.id) : null,
    },
    Prediction: {
      match: (prediction: PredictionView) => matchLoader.load(prediction.match_id),
    },
    LeaderboardEntry: {
      user: (row: LeaderboardRow) => userLoader.load(row.user_id),
    },
    Query: {
      userPredictions: (_: unknown, args: PageArgs & { user_id: string }) => read.forUser(args.user_id, args),
      leaderboard: (_: unknown, args: PageArgs & { period: LeaderboardPeriod }) => read.leaderboard(args.period, args),
      myRank: (_: unknown, { period }: { period: LeaderboardPeriod }, context: GraphQLContext) => read.rankOf(signedIn(context), period),
    },
    Mutation: {
      predict: (_: unknown, args: { match_id: string; outcome: Outcome; confidence?: number; share?: boolean; content?: string }, context: GraphQLContext) =>
        predict.make(signedIn(context), args.match_id, args.outcome, args.confidence ?? 1, args.share ? { content: args.content } : undefined),
      withdrawPrediction: async (_: unknown, { match_id }: { match_id: string }, context: GraphQLContext) => {
        await predict.withdraw(signedIn(context), match_id);
        return true;
      },
    },
  };
};
