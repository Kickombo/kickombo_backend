import { afterAll, beforeAll, beforeEach, expect, it } from "vitest";
import prisma from "@/prisma/client";
import { AuthClient } from "../../support/AuthClient";
import { DatabaseCleaner } from "../../support/DatabaseCleaner";
import { MailCatcher } from "../../support/MailCatcher";
import { TestServer } from "../../support/TestServer";

let server: TestServer;
let auth: AuthClient;

beforeAll(async () => {
  server = await TestServer.start({ mailer: new MailCatcher() });
  auth = new AuthClient(server);
});
afterAll(() => server.close());
beforeEach(() => DatabaseCleaner.clean());

it("a setting changed in the database changes behaviour without a deploy", async () => {
  const token = (await auth.register()).body.data.access_token;
  expect((await auth.resendVerification(token)).body.code).toBe("RATE_LIMITED");

  // What the admin portal will do: write the row (here, no wait between codes)
  await prisma.setting.create({ data: { key: "accounts.code_resend_seconds", value: 0 } });
  // The running server caches settings for 30 seconds; a fresh one reads the row at once
  const fresh = await TestServer.start({ mailer: new MailCatcher() });
  try {
    expect((await new AuthClient(fresh).resendVerification(token)).body.code).toBe("VERIFICATION_SENT");
  } finally {
    await fresh.close().catch(() => undefined);
  }
});

it("access tokens follow the configured lifetime", async () => {
  await prisma.setting.create({ data: { key: "accounts.access_token_ttl_seconds", value: 120 } });
  const fresh = await TestServer.start({ mailer: new MailCatcher() });
  try {
    const before = Date.now();
    const data = (await new AuthClient(fresh).register()).body.data;
    const ttl = Date.parse(data.access_token_expires_at) - before;
    expect(ttl).toBeGreaterThan(110_000);
    expect(ttl).toBeLessThan(130_000);
  } finally {
    await fresh.close().catch(() => undefined);
  }
});
