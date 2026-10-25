import fs from "fs";
import path from "path";
import { makeExecutableSchema } from "@graphql-tools/schema";
import { resolvers } from "@/resolvers";

const typeDefs = fs.readFileSync(path.join(__dirname, "../schema/schema.graphql"), "utf8");

// One executable schema, shared by the HTTP endpoint and the WebSocket server
export const schema = makeExecutableSchema({ typeDefs, resolvers });
