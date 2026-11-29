import { AppError, ErrorCode } from "@/errors";
import { GraphQLContext } from "@/shared/graphql";
import { Predict } from "../application";
import { Outcome } from "../domain";

const signedIn = (context: GraphQLContext): string => {
  if (!context.user) throw new AppError(ErrorCode.AUTH_TOKEN_MISSING);
  return context.user.id;
};

/** GraphQL transport for predictions */
export const predictionResolvers = (predict: Predict) => ({
  Match: {
    my_prediction: (match: { id: string }, _: unknown, context: GraphQLContext) =>
      context.user ? predict.mine(context.user.id, match.id) : null,
  },
  Mutation: {
    predict: (_: unknown, args: { match_id: string; outcome: Outcome; confidence?: number }, context: GraphQLContext) =>
      predict.make(signedIn(context), args.match_id, args.outcome, args.confidence ?? 1),
    withdrawPrediction: async (_: unknown, { match_id }: { match_id: string }, context: GraphQLContext) => {
      await predict.withdraw(signedIn(context), match_id);
      return true;
    },
  },
});
