import "dotenv/config";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "@/prisma/generated/client";

// Connections each process keeps (default 10, as node-postgres). Several processes multiply it,
// so keep processes × this under the database's limit (backend plan 0012)
const max = Number(process.env.DATABASE_POOL_MAX) || 10;
const adapter = new PrismaPg({ connectionString: process.env.DATABASE_URL, max });

const prisma = new PrismaClient({ adapter });
export default prisma;
