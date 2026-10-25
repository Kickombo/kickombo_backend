import prisma from "@/prisma/client";
import { PrismaClient } from "@/prisma/generated/client";
import { AnalysisSeeder } from "./AnalysisSeeder";
import { BaseSeeder } from "./BaseSeeder";
import { CounterSeeder } from "./CounterSeeder";
import { KickSeeder } from "./KickSeeder";
import { MatchSeeder } from "./MatchSeeder";
import { PredictionSeeder } from "./PredictionSeeder";
import { SeedLookup } from "./SeedLookup";
import { SettlementSeeder } from "./SettlementSeeder";
import { SocialSeeder } from "./SocialSeeder";
import { SportSeeder } from "./SportSeeder";
import { TeamSeeder } from "./TeamSeeder";
import { UserSeeder } from "./UserSeeder";

/**
 * Main seeder class that orchestrates all seeders
 */
class DatabaseSeeder {
  private seeders: BaseSeeder[];

  constructor(private prisma: PrismaClient) {
    const lookup = new SeedLookup(prisma);
    // Registered in the order they must run
    this.seeders = [
      new SportSeeder(prisma, lookup),
      new TeamSeeder(prisma, lookup),
      new UserSeeder(prisma, lookup),
      new MatchSeeder(prisma, lookup),
      new KickSeeder(prisma, lookup),
      new AnalysisSeeder(prisma, lookup),
      new PredictionSeeder(prisma, lookup),
      new SocialSeeder(prisma, lookup),
      new CounterSeeder(prisma, lookup),
      new SettlementSeeder(prisma, lookup),
    ];
  }

  async seed(): Promise<void> {
    // Never seed over existing data (e.g. a hosted database by mistake)
    if ((await this.prisma.user.count()) > 0) {
      console.log("Database already has users; run `npm run db:reset` to reseed. Nothing changed.");
      return;
    }

    console.log("Starting database seeding...");
    for (const seeder of this.seeders) {
      await seeder.seed();
    }
    console.log("Database seeding completed successfully!");
  }
}

async function main() {
  try {
    await new DatabaseSeeder(prisma).seed();
  } catch (error) {
    console.error("Error seeding database:", error);
    process.exitCode = 1;
  } finally {
    await prisma.$disconnect();
  }
}

main();
