import fs from "fs";
import cors from "cors";
import path from "path";
import express from "express";
import { env } from "./config";
import { createServer } from "http";
import { UserRoutes } from "@/routes";
import { resolvers } from "@/resolvers";
import { ApolloServer } from "@apollo/server";
import { swaggerDocs } from "@/utils/swagger";
// import { createContext } from "@/prisma/context";
import { errorHandler, notFound } from "@/middlewares";
import { expressMiddleware } from '@as-integrations/express5';
import { ApolloServerPluginDrainHttpServer } from '@apollo/server/plugin/drainHttpServer'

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
    return res.status(200).send("Welcome to SoccerVerse API!");
  });

  app.use("/api/users", UserRoutes);

  swaggerDocs(app, Number(port));

  const httpServer = createServer(app);
  // 3
  const apolloServer = new ApolloServer({
    typeDefs,
    resolvers,
    plugins: [ApolloServerPluginDrainHttpServer({ httpServer })],
  });

  // 4
  await apolloServer.start();

  // 5
  app.use(
    "/api/graphql",
    expressMiddleware(apolloServer, {
      // context: createContext,
    })
  );
  // 6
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
