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
let token: string;

beforeAll(async () => {
  server = await TestServer.start({ mailer: mail });
  auth = new AuthClient(server);
});
afterAll(() => server.close());
beforeEach(async () => {
  await DatabaseCleaner.clean();
  mail.clear();
  token = (await auth.register()).body.data.access_token;
});

describe("email verification", () => {
  it("emails a 6-digit code on sign-up", () => {
    const message = mail.lastTo(EMAIL);
    expect(message?.subject).toBe(`${mail.codeFor(EMAIL)} is your Kickombo verification code`);
    expect(message?.text).toContain("Ada");
    expect(message?.html).toContain("Confirm your email");
    expect(message?.html).toContain(mail.codeFor(EMAIL));
    expect(mail.codeFor(EMAIL)).toMatch(/^\d{6}$/);
  });

  it("confirms the email with the right code", async () => {
    const response = await auth.verifyEmail(token, mail.codeFor(EMAIL));
    expect(response.status).toBe(200);
    expect(response.body.code).toBe("EMAIL_VERIFIED");
    expect((await auth.profile(token)).body.data.email_verified).toBe(true);

    const resend = await auth.resendVerification(token);
    expect(resend.body.code).toBe("EMAIL_ALREADY_VERIFIED");
  });

  it("rejects a wrong code, and kills the code after 5 wrong guesses", async () => {
    const code = mail.codeFor(EMAIL);
    const wrong = code === "000000" ? "111111" : "000000";
    for (let i = 0; i < 5; i++) expect((await auth.verifyEmail(token, wrong)).body.code).toBe("AUTH_CODE_INVALID");

    const response = await auth.verifyEmail(token, code);
    expect(response.status).toBe(400);
    expect(response.body.code).toBe("AUTH_CODE_EXPIRED");
    expect((await auth.profile(token)).body.data.email_verified).toBe(false);
  });

  it("limits resends to one a minute, and a resent code replaces the old one", async () => {
    const first = mail.codeFor(EMAIL);
    const tooSoon = await auth.resendVerification(token);
    expect(tooSoon.status).toBe(429);
    expect(tooSoon.body.code).toBe("RATE_LIMITED");

    await ageCodes(61);
    const resend = await auth.resendVerification(token);
    expect(resend.body.code).toBe("VERIFICATION_SENT");
    const second = mail.codeFor(EMAIL);

    // The old code is now just a wrong code for the live one
    if (first !== second) expect((await auth.verifyEmail(token, first)).body.code).toBe("AUTH_CODE_INVALID");
    expect((await auth.verifyEmail(token, second)).status).toBe(200);
  });

  it("needs a signed-in user", async () => {
    expect((await server.http().post("/api/auth/email/verify").send({ code: "123456" })).status).toBe(401);
    expect((await server.http().post("/api/auth/email/resend")).status).toBe(401);
  });
});
