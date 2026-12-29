import { PrismaClient } from "@/prisma/generated/client";
import { EventBus, InMemoryEventBus } from "@/shared/events";
import { GraphQLModule } from "@/shared/graphql";
import { FixedSettings, Settings } from "@/shared/settings";
import { Predict, ReadPredictions, Settle } from "./application";
import { predictionResolvers, predictionTypeDefs } from "./graphql";
import { PrismaPredictionRepository } from "./infrastructure";
import { MatchClocks, MatchReader, People, PredictionKicks } from "./ports";

export interface PredictionsDependencies {
  prisma: PrismaClient;
  settings: Settings;
  events: EventBus;
  matches: MatchClocks & MatchReader;
  kicks: PredictionKicks;
  people: People;
}

/** What the rest of the app gets from the predictions module */
export interface PredictionsModule {
  graphql: GraphQLModule;
  /** Settle one match now (also runs on its own when a match completes) */
  settle(matchId: string): Promise<boolean>;
}

export const createPredictionsModule = (deps: PredictionsDependencies): PredictionsModule => {
  const repository = new PrismaPredictionRepository(deps.prisma);
  const settle = new Settle(repository, deps.settings, deps.events);
  settle.listen();

  return {
    graphql: {
      typeDefs: predictionTypeDefs,
      resolvers: predictionResolvers(
        new Predict(repository, deps.matches, deps.kicks, deps.events),
        new ReadPredictions(repository, deps.settings),
        deps.matches,
        deps.people
      ),
    },
    settle: (matchId) => settle.match(matchId),
  };
};

/** For the seed: settle with the default scoring values and no listeners */
export const settleWithDefaults = (prisma: PrismaClient, matchId: string): Promise<boolean> =>
  new Settle(new PrismaPredictionRepository(prisma), new FixedSettings(), new InMemoryEventBus({ error: () => undefined })).match(matchId);
