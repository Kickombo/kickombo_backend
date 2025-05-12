import startServer from "./app";
import { log } from "@/services/logger";

(async () => {
  const { apolloServer, app, httpServer, port } = await startServer();

  // 6
  httpServer.listen({ port }, () => {
    log.info(
      `Server listening on localhost:${port}`
      // ${apolloServer.graphqlPath}
    );
  });
})();
