import { PrismaClient } from "@/prisma/generated/client";
import { GraphQLModule } from "@/shared/graphql";
import { Throttle } from "@/shared/ratelimit";
import { Settings } from "@/shared/settings";
import { RecordViews } from "./application";
import { viewResolvers, viewTypeDefs } from "./graphql";
import { PrismaViewRepository } from "./infrastructure";

export interface ViewsDependencies {
  prisma: PrismaClient;
  settings: Settings;
  throttle: Throttle;
}

/** What the rest of the app gets from the views module: its API only */
export interface ViewsModule {
  graphql: GraphQLModule;
}

export const createViewsModule = (deps: ViewsDependencies): ViewsModule => {
  const views = new PrismaViewRepository(deps.prisma);
  return { graphql: { typeDefs: viewTypeDefs, resolvers: viewResolvers(new RecordViews(views, deps.settings, deps.throttle), views) } };
};
