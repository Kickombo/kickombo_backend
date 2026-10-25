import { PrismaClient } from "@/prisma/generated/client";
import { SeedLookup } from "./SeedLookup";

/**
 * Base seeder class that all seeders extend
 */
export abstract class BaseSeeder {
  constructor(
    protected prisma: PrismaClient,
    protected lookup: SeedLookup
  ) {}

  abstract seed(): Promise<void>;
}
