import prisma from "@/prisma/client";
import { createMatchesModule } from "@/modules/matches";
import { log } from "@/services/logger";
import { InMemoryEventBus } from "@/shared/events";
import { PrismaSettings } from "@/shared/settings";

/**
 * The match sync as its own process (decision M4): `npm run worker:matches`.
 * It only needs the database, settings and the event bus, so it scales and
 * moves out separately from the API.
 */
const settings = new PrismaSettings(prisma, log);
const events = new InMemoryEventBus(log);
const matches = createMatchesModule({ prisma, settings, events, log, provider: { kind: "demo" }, adminGuards: [] });

matches.scheduler.start();

const stop = async () => {
  matches.scheduler.stop();
  await prisma.$disconnect();
  process.exit(0);
};
process.on("SIGTERM", () => void stop());
process.on("SIGINT", () => void stop());
