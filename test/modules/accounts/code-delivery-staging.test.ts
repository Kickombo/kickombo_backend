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
  server = await TestServer.start({ mailer: mail, appEnv: "staging" });
  auth = new AuthClient(server);
});
afterAll(() => server.close());
beforeEach(async () => {
  await DatabaseCleaner.clean();
  mail.clear();
});

describe("codes on staging (and local)", () => {
  it("sign-up reports the email went out and includes the code", async () => {
    const response = await auth.register();
    expect(response.status).toBe(201);
    expect(response.body.code).toBe("USER_REGISTERED");
    expect(response.body.data.delivery).toEqual({ sent: true, driver: "log", code: mail.codeFor(EMAIL) });
  });

  it("when the email fails, sign-up still works and says why, with a code that verifies", async () => {
    mail.failWith = "UNREACHABLE";
    const response = await auth.register();
    expect(response.status).toBe(201);
    expect(response.body.code).toBe("USER_REGISTERED_EMAIL_NOT_SENT");
    const { delivery, access_token } = response.body.data;
    expect(delivery).toMatchObject({ sent: false, reason: "UNREACHABLE" });
    expect(delivery.code).toMatch(/^\d{6}$/);
    expect((await auth.verifyEmail(access_token, delivery.code)).body.code).toBe("EMAIL_VERIFIED");
  });

  it("resend and forgot-password report a failed email and include the code", async () => {
    const token = (await auth.register()).body.data.access_token;
    await ageCodes(61);
    mail.failWith = "SIGN_IN_REJECTED";

    const resend = await auth.resendVerification(token);
    expect(resend.status).toBe(200);
    expect(resend.body.code).toBe("EMAIL_NOT_SENT_CODE_INCLUDED");
    expect(resend.body.data.delivery).toMatchObject({ sent: false, reason: "SIGN_IN_REJECTED", code: expect.stringMatching(/^\d{6}$/) });

    const forgot = await auth.forgotPassword(EMAIL);
    expect(forgot.body.code).toBe("EMAIL_NOT_SENT_CODE_INCLUDED");
    expect((await auth.resetPassword(forgot.body.data.delivery.code)).body.code).toBe("PASSWORD_RESET");
  });
});
