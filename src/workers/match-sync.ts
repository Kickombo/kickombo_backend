import prisma from "@/prisma/client";
import { env } from "@/config";
import { matchProviderFromEnv, teamProviderFromEnv } from "@/config/matchProvider";
import { createMatchesModule } from "@/modules/matches";
import { log } from "@/services/logger";
import { EventBusFactory } from "@/shared/events";
import { PrismaSettings } from "@/shared/settings";

/**
 * The match sync as its own process (decision M4): `npm run worker:matches`.
 * It needs only the database, settings and the event bus; its events reach
 * the API through Postgres, so the app sees live updates.
 */
const main = async () => {
  const settings = new PrismaSettings(prisma, log);
  const eventBus = await EventBusFactory.create(env.EVENT_BUS, env.DATABASE_URL ?? "", log);
  const matches = createMatchesModule({
    prisma, settings, events: eventBus.bus, log, provider: matchProviderFromEnv(), teamProvider: teamProviderFromEnv(), adminGuards: [],
  });
  matches.scheduler.start();
  matches.teamScheduler?.start();

  const stop = async () => {
    matches.scheduler.stop();
    matches.teamScheduler?.stop();
    await eventBus.close();
    await prisma.$disconnect();
    process.exit(0);
  };
  process.on("SIGTERM", () => void stop());
  process.on("SIGINT", () => void stop());
};

void main();
