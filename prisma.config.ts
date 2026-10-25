import "dotenv/config";
import { defineConfig, env } from "prisma/config";

export default defineConfig({
  schema: "src/prisma/schema",
  migrations: {
    path: "src/prisma/schema/migrations",
    seed: "ts-node -r tsconfig-paths/register src/prisma/seed/index.ts",
  },
  datasource: {
    url: env("DATABASE_URL"),
  },
});
