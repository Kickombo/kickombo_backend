import fs from "fs";
import path from "path";
import { makeExecutableSchema } from "@graphql-tools/schema";
import { resolvers } from "@/resolvers";
import { GraphQLModule } from "@/shared/graphql";

// The schema that predates modules: base types, Query, Mutation, Subscription
const legacy: GraphQLModule = {
  typeDefs: fs.readFileSync(path.join(__dirname, "../schema/schema.graphql"), "utf8"),
  resolvers,
};

/** One executable schema from every module's part; used by HTTP and the WebSocket */
export const buildSchema = (modules: GraphQLModule[] = []) =>
  makeExecutableSchema({
    typeDefs: [legacy.typeDefs, ...modules.map((m) => m.typeDefs)],
    resolvers: [legacy.resolvers, ...modules.map((m) => m.resolvers)],
  });
