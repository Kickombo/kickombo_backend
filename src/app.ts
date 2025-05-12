import { createServer } from "http";
import path from "path";
import fs from "fs";
import express from "express";
import { ApolloServer } from "apollo-server-express";
import { resolvers } from "@/resolvers";
import { createContext } from "@/prisma/context";
import cors from "cors";
import { errorHandler, notFound } from "@/middlewares";
import { UserRoutes } from "@/routes";
import { swaggerDocs } from "@/utils/swagger";
import { env } from "./config";

const schemaPath = path.join(__dirname, "./schema/schema.graphql");
const typeDefs = fs.readFileSync(schemaPath, "utf8");

const port = env.PORT || 5500;

// 1
const startServer = async () => {
  // 2
  const app = express();

  app.use(express.json());
  app.use(express.urlencoded({ extended: true }));
  app.use(cors({ origin: "*" }));
  app.use(function (req, res, next) {
    res.header("Access-Control-Allow-Origin", "*");
    res.header(
      "Access-Control-Allow-Headers",
      "Origin, X-Requested-With, Content-Type, Accept"
    );
    next();
  });

  app.get("/", async (_req: any, res: any) => {
    return res.status(200).send("Welcome to Try Darsh!");
  });

  app.use("/api/users", UserRoutes);

  swaggerDocs(app, Number(port));

  const httpServer = createServer(app);
  // 3
  const apolloServer = new ApolloServer({
    typeDefs,
    resolvers,
    context: createContext,
  });

  // 4
  await apolloServer.start();

  // 5
  apolloServer.applyMiddleware({
    app,
    path: "/api/graphql",
  });
  app.use(notFound);
  app.use(errorHandler);

  return {
    app,
    apolloServer,
    httpServer,
    port,
  };
};

export default startServer;
