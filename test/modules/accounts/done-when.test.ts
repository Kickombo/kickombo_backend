import { afterAll, beforeAll, expect, it } from "vitest";
import { AuthClient } from "../../support/AuthClient";
import { ageCodes } from "../../support/CodeClock";
import { DatabaseCleaner } from "../../support/DatabaseCleaner";
import { MailCatcher } from "../../support/MailCatcher";
import { TestServer } from "../../support/TestServer";

/**
 * The "done when" of feature 1 in docs/mvp-implementation-guide.md, in order:
 * register, verify, log in on two devices, refresh, log out one device,
 * reset the password and delete the account.
 */
const EMAIL = "ada@kickombo.test";
const mail = new MailCatcher();
let server: TestServer;
let auth: AuthClient;

beforeAll(async () => {
  server = await TestServer.start({ mailer: mail });
  auth = new AuthClient(server);
  await DatabaseCleaner.clean();
});
afterAll(() => server.close());

it("covers the whole account lifecycle", async () => {
  // Register
  const registered = await auth.register();
  expect(registered.status).toBe(201);

  // Verify
  const verify = await auth.verifyEmail(registered.body.data.access_token, mail.codeFor(EMAIL));
  expect(verify.body.code).toBe("EMAIL_VERIFIED");

  // Log in on two devices
  const phone = await auth.signIn("Phone");
  const laptop = await auth.signIn("Laptop");
  const devices = (await auth.sessions(phone.access_token)).body.data as { user_agent: string | null }[];
  expect(devices.map((d) => d.user_agent)).toEqual(expect.arrayContaining(["Phone", "Laptop"]));

  // Refresh
  const refreshed = (await auth.refresh(phone.refresh_token)).body.data;
  expect(refreshed.access_token).toEqual(expect.any(String));

  // Log out one device: the laptop goes, the phone stays
  expect((await auth.logout(laptop.access_token)).body.code).toBe("LOGGED_OUT");
  expect((await auth.sessions(laptop.access_token)).status).toBe(401);
  expect((await auth.sessions(refreshed.access_token)).status).toBe(200);

  // Reset the password: every device is signed out, the new password works
  await ageCodes(61);
  await auth.forgotPassword();
  expect((await auth.resetPassword(mail.codeFor(EMAIL), "brand-new-pass")).body.code).toBe("PASSWORD_RESET");
  expect((await auth.sessions(refreshed.access_token)).status).toBe(401);
  const again = await auth.signIn.call(auth, "Phone").catch(() => null);
  expect(again).toBeNull(); // old password
  const fresh = (await auth.login(EMAIL, "brand-new-pass")).body.data;

  // Delete the account
  const deleted = await server
    .http()
    .delete("/api/users/me")
    .set("Authorization", `Bearer ${fresh.access_token}`)
    .send({ password: "brand-new-pass" });
  expect(deleted.body.code).toBe("ACCOUNT_DELETED");
  expect((await auth.login(EMAIL, "brand-new-pass")).status).toBe(401);
});
