import "dotenv/config";
import { defineConfig } from "prisma/config";

export default defineConfig({
  schema: "src/prisma/schema",
  migrations: {
    path: "src/prisma/schema/migrations",
    seed: "ts-node -r tsconfig-paths/register src/prisma/seed/index.ts",
  },
  datasource: {
    // Read directly so `prisma generate` (at build time) works without a database; migrate still needs it
    url: process.env.DATABASE_URL ?? "",
  },
});
