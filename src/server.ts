import cluster from "node:cluster";
import startServer from "./app";
import { env } from "./config";
import { log } from "@/services/logger";
import { t } from "@/messages";
import { RuntimeSampler } from "@/shared/metrics";

// One process uses one CPU core. WEB_CONCURRENCY runs several on one machine, sharing the port
// (backend plan 0012); live events, rate limits and the clean-up already work across processes
const processes = Math.max(1, Number(process.env.WEB_CONCURRENCY) || 1);

if (processes > 1 && cluster.isPrimary) {
  log.info(t("log.CLUSTER_STARTING", { processes }));
  const fork = (index: number) => cluster.fork({ KICKOMBO_WORKER: String(index) }).on("exit", (code) => {
    // A process that dies is replaced, keeping its number (process 1 runs the background jobs)
    if (code !== 0) fork(index);
  });
  for (let i = 1; i <= processes; i++) fork(i);
} else {
  (async () => {
    const { httpServer, port } = await startServer();
    httpServer.listen({ port }, () => {
      log.info(t("log.SERVER_LISTENING", { port }));
      if (env.API_DOCS) log.info(t("log.DOCS_AVAILABLE", { port }));
    });
    // Load tests only: how busy the server is, every few seconds
    if (process.env.LOAD_METRICS === "true") new RuntimeSampler(httpServer, log).start();
  })();
}
