import { TestDatabaseUrl } from "../support/TestDatabaseUrl";

// Runs before each test file's imports, so the Prisma client connects to the test database
process.env.DATABASE_URL = TestDatabaseUrl.resolve().toString();
process.env.NODE_ENV = "test";
process.env.JWT_ACCESS_TOKEN_SECRET ??= "test-access-secret";
process.env.JWT_REFRESH_TOKEN_SECRET ??= "test-refresh-secret";
