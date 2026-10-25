import { withFilter } from "graphql-subscriptions";
import { Context } from "@/prisma/context";
import { MatchUpdatedPayload, Topics } from "@/services/realtime";

interface MatchUpdatedArgs {
  match_id: string;
}

export const matchUpdated = {
  // graphql-ws always passes the context built in SubscriptionServer
  subscribe: withFilter<MatchUpdatedPayload, MatchUpdatedArgs, Context>(
    (_payload, _args, context) =>
      context!.pubsub.asyncIterableIterator(Topics.MATCH_UPDATED),
    (payload, args) =>
      payload?.matchUpdated.id === args?.match_id
  ),
};
