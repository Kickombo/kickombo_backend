import "dotenv/config";

/**
 * The URL of the test database: TEST_DATABASE_URL, or DATABASE_URL with
 * "_test" appended to the database name. Refuses any database whose name
 * doesn't end in "_test", because the tests wipe it.
 */
export class TestDatabaseUrl {
  static resolve(env: NodeJS.ProcessEnv = process.env): URL {
    const raw = env.TEST_DATABASE_URL ?? TestDatabaseUrl.derive(env.DATABASE_URL);
    const url = new URL(raw);
    if (!TestDatabaseUrl.databaseName(url).endsWith("_test")) {
      throw new Error(`Refusing to run tests against "${TestDatabaseUrl.databaseName(url)}": the name must end in _test`);
    }
    return url;
  }

  static databaseName(url: URL): string {
    return url.pathname.replace(/^\//, "");
  }

  private static derive(databaseUrl?: string): string {
    if (!databaseUrl) throw new Error("Set DATABASE_URL or TEST_DATABASE_URL to run the tests");
    const url = new URL(databaseUrl);
    url.pathname = `/${TestDatabaseUrl.databaseName(url)}_test`;
    return url.toString();
  }
}
