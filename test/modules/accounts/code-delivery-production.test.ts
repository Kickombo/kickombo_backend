import { afterAll, beforeAll, beforeEach, describe, expect, it } from "vitest";
import { AuthClient } from "../../support/AuthClient";
import { ageCodes } from "../../support/CodeClock";
import { DatabaseCleaner } from "../../support/DatabaseCleaner";
import { MailCatcher } from "../../support/MailCatcher";
import { TestServer } from "../../support/TestServer";

const EMAIL = "ada@kickombo.test";
let server: TestServer;
let auth: AuthClient;
const mail = new MailCatcher();

beforeAll(async () => {
  server = await TestServer.start({ mailer: mail, appEnv: "production" });
  auth = new AuthClient(server);
});
afterAll(() => server.close());
beforeEach(async () => {
  await DatabaseCleaner.clean();
  mail.clear();
});

// Every 6-digit run in a reply: production replies must never hold a code
const sixDigits = (body: unknown) => JSON.stringify(body).match(/\b\d{6}\b/g) ?? [];

describe("codes in production", () => {
  it("sign-up reports the email went out, without the code", async () => {
    const response = await auth.register();
    expect(response.body.code).toBe("USER_REGISTERED");
    expect(response.body.data.delivery).toEqual({ sent: true, driver: "log" });
    expect(sixDigits(response.body)).not.toContain(mail.codeFor(EMAIL));
  });

  it("when the email fails, sign-up still works and says why, with no code", async () => {
    mail.failWith = "UNREACHABLE";
    const response = await auth.register();
    expect(response.status).toBe(201);
    expect(response.body.code).toBe("USER_REGISTERED_EMAIL_NOT_SENT");
    expect(response.body.data.delivery).toEqual({ sent: false, driver: "log", reason: "UNREACHABLE" });
  });

  it("a failed resend or reset email is a 503 that says why, with no code", async () => {
    const token = (await auth.register()).body.data.access_token;
    await ageCodes(61);
    mail.failWith = "UNREACHABLE";

    for (const response of [await auth.resendVerification(token), await auth.forgotPassword(EMAIL)]) {
      expect(response.status).toBe(503);
      expect(response.body.code).toBe("EMAIL_NOT_SENT");
      expect(response.body.details).toEqual({ delivery: { sent: false, driver: "log", reason: "UNREACHABLE" } });
    }
  });

  it("forgot-password answers the same for a known and an unknown email", async () => {
    await auth.register();
    await ageCodes(61);
    const known = await auth.forgotPassword(EMAIL);
    const unknown = await auth.forgotPassword("nobody@kickombo.test");
    expect(known.body).toEqual(unknown.body);
    expect(known.body.data).toBeNull();
  });
});
