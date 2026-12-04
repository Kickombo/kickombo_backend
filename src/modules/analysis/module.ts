import { PrismaClient } from "@/prisma/generated/client";
import { GraphQLModule } from "@/shared/graphql";
import { Settings } from "@/shared/settings";
import { PostFormation, ReadBoards } from "./application";
import { analysisResolvers, analysisTypeDefs } from "./graphql";
import { PrismaBoardRepository } from "./infrastructure";
import { AnalysisKicks, SportCatalog, TeamCatalog } from "./ports";

export interface AnalysisDependencies {
  prisma: PrismaClient;
  settings: Settings;
  kicks: AnalysisKicks;
  teams: TeamCatalog;
  sports: SportCatalog;
}

/** What the rest of the app gets from the analysis module: formation boards today, the full tool later */
export interface AnalysisModule {
  graphql: GraphQLModule;
}

export const createAnalysisModule = (deps: AnalysisDependencies): AnalysisModule => {
  const boards = new PrismaBoardRepository(deps.prisma);
  return {
    graphql: {
      typeDefs: analysisTypeDefs,
      resolvers: analysisResolvers(
        new PostFormation(boards, deps.kicks, deps.teams, deps.sports, deps.settings),
        new ReadBoards(boards, deps.settings),
        deps.kicks,
        deps.teams
      ),
    },
  };
};
