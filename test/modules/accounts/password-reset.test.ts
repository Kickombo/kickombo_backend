import { afterAll, beforeAll, beforeEach, describe, expect, it } from "vitest";
import { AuthClient, SignedIn } from "../../support/AuthClient";
import { DatabaseCleaner } from "../../support/DatabaseCleaner";
import { MailCatcher } from "../../support/MailCatcher";
import { TestServer } from "../../support/TestServer";

const EMAIL = "ada@kickombo.test";
let server: TestServer;
let auth: AuthClient;
const mail = new MailCatcher();
let phone: SignedIn;

beforeAll(async () => {
  server = await TestServer.start({ mailer: mail });
  auth = new AuthClient(server);
});
afterAll(() => server.close());
beforeEach(async () => {
  await DatabaseCleaner.clean();
  await auth.register();
  phone = await auth.signIn("Phone");
  mail.clear();
});

describe("password reset", () => {
  it("answers the same for unknown emails and sends nothing", async () => {
    const known = await auth.forgotPassword(EMAIL);
    const unknown = await auth.forgotPassword("nobody@kickombo.test");
    expect(unknown.status).toBe(200);
    expect(unknown.body.code).toBe(known.body.code);
    expect(unknown.body.code).toBe("PASSWORD_RESET_REQUESTED");
    expect(mail.sent.map((m) => m.to)).toEqual([EMAIL]);
    expect(mail.lastTo(EMAIL)?.subject).toBe(`${mail.codeFor(EMAIL)} is your Kickombo password reset code`);
  });

  it("sets the new password, signs every device out and confirms the email", async () => {
    await auth.forgotPassword(" ADA@kickombo.test ");
    const response = await auth.resetPassword(mail.codeFor(EMAIL));
    expect(response.status).toBe(200);
    expect(response.body.code).toBe("PASSWORD_RESET");

    expect((await auth.sessions(phone.access_token)).status).toBe(401);
    expect((await auth.refresh(phone.refresh_token)).status).toBe(401);
    expect((await auth.login(EMAIL, "correct-horse")).status).toBe(401);

    const fresh = await auth.login(EMAIL, "new-password-1");
    expect(fresh.status).toBe(200);
    expect(fresh.body.data.user.email_verified).toBe(true);
  });

  it("a code works once", async () => {
    await auth.forgotPassword();
    const code = mail.codeFor(EMAIL);
    expect((await auth.resetPassword(code)).status).toBe(200);
    expect((await auth.resetPassword(code, "another-password")).body.code).toBe("AUTH_CODE_EXPIRED");
  });

  it("rejects a wrong code, an unknown email and a short password", async () => {
    await auth.forgotPassword();
    const code = mail.codeFor(EMAIL);
    const wrong = code === "000000" ? "111111" : "000000";

    expect((await auth.resetPassword(wrong)).body.code).toBe("AUTH_CODE_INVALID");
    expect((await auth.resetPassword(code, "new-password-1", "nobody@kickombo.test")).body.code).toBe("AUTH_CODE_INVALID");
    expect((await auth.resetPassword(code, "short")).body.code).toBe("USER_INVALID_PASSWORD");
    // None of that used the code up or changed anything
    expect((await auth.sessions(phone.access_token)).status).toBe(200);
    expect((await auth.resetPassword(code)).status).toBe(200);
  });

  it("stays quiet when asked again within a minute", async () => {
    await auth.forgotPassword();
    const again = await auth.forgotPassword();
    expect(again.status).toBe(200);
    expect(mail.sent).toHaveLength(1);
  });
});
