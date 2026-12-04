import { execSync } from "node:child_process";
import { Client } from "pg";
import { TestDatabaseUrl } from "../support/TestDatabaseUrl";

/** Creates the test database if needed and applies every migration, once per run */
export default async function setup() {
  const url = TestDatabaseUrl.resolve();
  const name = TestDatabaseUrl.databaseName(url);

  const admin = new URL(url);
  admin.pathname = "/postgres";
  const client = new Client({ connectionString: admin.toString() });
  await client.connect();
  const { rowCount } = await client.query("SELECT 1 FROM pg_database WHERE datname = $1", [name]);
  if (!rowCount) await client.query(`CREATE DATABASE "${name}"`);
  await client.end();

  execSync("npx prisma migrate deploy", {
    env: { ...process.env, DATABASE_URL: url.toString() },
    stdio: "ignore",
  });
}
