import { makeExecutableSchema } from "@graphql-tools/schema";
import { GraphQLModule } from "@/shared/graphql";
import { rootTypeDefs } from "./rootTypeDefs";

/** One executable schema from every module's part; used by HTTP and the WebSocket */
export const buildSchema = (modules: GraphQLModule[] = []) =>
  makeExecutableSchema({
    typeDefs: [rootTypeDefs, ...modules.map((m) => m.typeDefs)],
    resolvers: modules.map((m) => m.resolvers),
  });
