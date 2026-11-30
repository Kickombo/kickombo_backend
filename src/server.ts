import startServer from "./app";
import { log } from "@/services/logger";
import { t } from "@/messages";
import { RuntimeSampler } from "@/shared/metrics";

(async () => {
  const { apolloServer, app, httpServer, port } = await startServer();

  // 6
  httpServer.listen({ port }, () => {
    log.info(t("log.SERVER_LISTENING", { port }));
  });
  // Load tests only (backend plan 0012): how busy the server is, every few seconds
  if (process.env.LOAD_METRICS === "true") new RuntimeSampler(httpServer, log).start();
})();
