import { PrismaClient } from "@/prisma/generated/client";
import { GraphQLModule } from "@/shared/graphql";
import { ReadMatches } from "./application";
import { matchResolvers, matchTypeDefs } from "./graphql";
import { PrismaMatchReadRepository } from "./infrastructure";

export interface MatchesDependencies {
  prisma: PrismaClient;
}

/** What the rest of the app gets from the matches module */
export interface MatchesModule {
  graphql: GraphQLModule;
}

export const createMatchesModule = (deps: MatchesDependencies): MatchesModule => {
  const read = new ReadMatches(new PrismaMatchReadRepository(deps.prisma));
  return { graphql: { typeDefs: matchTypeDefs, resolvers: matchResolvers(read) } };
};
