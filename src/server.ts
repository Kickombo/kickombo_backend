import startServer from "./app";
import { log } from "@/services/logger";
import { t } from "@/messages";

(async () => {
  const { apolloServer, app, httpServer, port } = await startServer();

  // 6
  httpServer.listen({ port }, () => {
    log.info(t("log.SERVER_LISTENING", { port }));
  });
})();
