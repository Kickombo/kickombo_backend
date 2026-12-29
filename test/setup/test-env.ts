import { TestDatabaseUrl } from "../support/TestDatabaseUrl";

// Runs before each test file's imports, so the Prisma client connects to the test database
process.env.DATABASE_URL = TestDatabaseUrl.resolve().toString();
process.env.NODE_ENV = "test";
// Fast password hashing in tests only; production uses the default 12
process.env.BCRYPT_COST = "4";
// One process in tests: events stay in memory and handlers finish before publish returns
process.env.EVENT_BUS = "memory";
// Tests run the media clean-up themselves
process.env.MEDIA_CLEANUP_IN_PROCESS = "false";
process.env.JWT_ACCESS_TOKEN_SECRET ??= "test-access-secret";
// Nor call the real team provider
process.env.TEAM_PROVIDER = "none";
// Tests never send real email, whatever .env holds: they log it (or a test passes a MailCatcher)
process.env.MAIL_DRIVER = "log";
process.env.EMAIL_HOST = "";
process.env.EMAIL_PASS = "";
