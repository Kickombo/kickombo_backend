import { PrismaClient } from "@/prisma/generated/client";
import { CounterStore } from "./CounterStore";

/** Counters in Postgres (decision S7): no new infrastructure; Redis can replace it behind the same port */
export class PostgresCounterStore implements CounterStore {
  constructor(private prisma: PrismaClient) {}

  async hit(key: string, windowStart: Date): Promise<number> {
    const [row] = await this.prisma.$queryRaw<{ hits: number }[]>`
      INSERT INTO rate_limit_counters (key, window_start, hits) VALUES (${key}, ${windowStart}, 1)
      ON CONFLICT (key, window_start) DO UPDATE SET hits = rate_limit_counters.hits + 1
      RETURNING hits`;
    return row!.hits;
  }

  async clearBefore(before: Date): Promise<void> {
    await this.prisma.rateLimitCounter.deleteMany({ where: { window_start: { lt: before } } });
  }
}
