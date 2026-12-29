import { monitorEventLoopDelay } from "perf_hooks";
import { Server } from "node:http";
import { Logger } from "pino";
import { t } from "@/messages";

/**
 * For load tests only (LOAD_METRICS=true): every few seconds, logs how long requests
 * wait for Node's single thread (event loop delay), memory, and open connections.
 */
export class RuntimeSampler {
  private timer: NodeJS.Timeout | null = null;
  private delay = monitorEventLoopDelay({ resolution: 10 });

  constructor(
    private server: Server,
    private log: Pick<Logger, "info">,
    private everyMs = 5000
  ) {}

  start(): void {
    this.delay.enable();
    this.timer = setInterval(() => void this.sample(), this.everyMs);
    this.timer.unref();
  }

  private async sample(): Promise<void> {
    const ms = (ns: number) => Math.round(ns / 1e4) / 100;
    const connections = await new Promise<number>((resolve) => this.server.getConnections((_, n) => resolve(n)));
    const memory = process.memoryUsage();
    this.log.info(
      {
        load_metrics: {
          loop_delay_p50_ms: ms(this.delay.percentile(50)),
          loop_delay_p99_ms: ms(this.delay.percentile(99)),
          loop_delay_max_ms: ms(this.delay.max),
          rss_mb: Math.round(memory.rss / 1048576),
          heap_mb: Math.round(memory.heapUsed / 1048576),
          connections,
        },
      },
      t("log.LOAD_METRICS")
    );
    this.delay.reset();
  }
}
