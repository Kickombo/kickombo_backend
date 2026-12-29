/**
 * What a module adds to the one GraphQL schema: its own type definitions
 * (using `extend type Query` / `extend type Mutation`) and their resolvers.
 * A module that moves out becomes its own GraphQL service (or a federated subgraph)
 * with the same pieces.
 */
export interface GraphQLModule {
  typeDefs: string;
  // Type name to field resolvers; graphql-tools checks the shape when the schema is built
  resolvers: Record<string, any>;
}
