import { describe, expect, it, vi } from "vitest";
import { ENVIRONMENT_RULES } from "@/config/appEnvironment";
import { BrevoMailer, MailAddress, MailerFactory, MailFailure, MailHealth } from "@/shared/mail";
import { SmtpErrors } from "@/shared/mail/SmtpErrors";

const message = { to: "ada@kickombo.test", subject: "123456 is your code", text: "Code 123456", html: "<p>123456</p>" };
const brevo = (answer: () => Promise<Response>) => {
  const http = vi.fn(answer);
  return { http, mailer: new BrevoMailer({ apiKey: "key", from: "Kickombo <kickombodev@gmail.com>", timeoutMs: 1000 }, http as unknown as typeof fetch) };
};

describe("BrevoMailer", () => {
  it("sends the message through Brevo's API with the key and sender", async () => {
    const { http, mailer } = brevo(async () => new Response("{}", { status: 201 }));
    await mailer.send(message);
    const [url, init] = http.mock.calls[0] as unknown as [string, RequestInit];
    expect(url).toBe("https://api.brevo.com/v3/smtp/email");
    expect((init.headers as Record<string, string>)["api-key"]).toBe("key");
    expect(JSON.parse(String(init.body))).toEqual({
      sender: { name: "Kickombo", email: "kickombodev@gmail.com" },
      to: [{ email: "ada@kickombo.test" }],
      subject: message.subject,
      textContent: message.text,
      htmlContent: message.html,
    });
  });

  it("says why it failed: no answer, a refused key, or anything else", async () => {
    const reason = async (answer: () => Promise<Response>) => (await brevo(answer).mailer.send(message).catch((e: MailFailure) => e))?.reason;
    expect(await reason(async () => { throw new Error("timeout"); })).toBe("UNREACHABLE");
    expect(await reason(async () => new Response("bad key", { status: 401 }))).toBe("SIGN_IN_REJECTED");
    expect(await reason(async () => new Response("bad sender", { status: 400 }))).toBe("FAILED");
  });

  it("checks the key by reading the account, sending nothing", async () => {
    const { http, mailer } = brevo(async () => new Response("{}", { status: 200 }));
    await mailer.verify();
    expect(http.mock.calls[0][0]).toBe("https://api.brevo.com/v3/account");
  });
});

describe("SMTP failures", () => {
  it("tells a server that never answered from a refused sign-in", () => {
    expect(SmtpErrors.classify({ code: "ETIMEDOUT" }).reason).toBe("UNREACHABLE");
    expect(SmtpErrors.classify({ code: "ECONNECTION" }).reason).toBe("UNREACHABLE");
    expect(SmtpErrors.classify({ code: "EAUTH" }).reason).toBe("SIGN_IN_REJECTED");
    expect(SmtpErrors.classify({ code: "EENVELOPE" }).reason).toBe("FAILED");
  });
});

describe("mail settings", () => {
  it("MAIL_DRIVER=brevo needs BREVO_API_KEY and EMAIL_FROM", () => {
    const log = { info: vi.fn() };
    const env = { MAIL_DRIVER: "brevo" as const, BREVO_API_KEY: "key", EMAIL_FROM: "Kickombo <kickombodev@gmail.com>" };
    expect(MailerFactory.create(env, log)).toBeInstanceOf(BrevoMailer);
    expect(() => MailerFactory.create({ ...env, BREVO_API_KEY: "" }, log)).toThrow("BREVO_API_KEY");
    expect(() => MailerFactory.create({ ...env, EMAIL_FROM: "" }, log)).toThrow("EMAIL_FROM");
  });

  it("reads senders with and without a name", () => {
    expect(MailAddress.parse("Kickombo <hi@kickombo.com>")).toEqual({ name: "Kickombo", email: "hi@kickombo.com" });
    expect(MailAddress.parse("hi@kickombo.com")).toEqual({ email: "hi@kickombo.com" });
  });

  it("the start-up check names the actual problem", async () => {
    const env = { MAIL_DRIVER: "smtp" as const, EMAIL_HOST: "smtp.gmail.com", EMAIL_PORT: 587 };
    const check = async (reason: "UNREACHABLE" | "SIGN_IN_REJECTED") => {
      const log = { info: vi.fn(), error: vi.fn() };
      await MailHealth.report({ send: vi.fn(), verify: async () => { throw new MailFailure(reason); } }, env, log);
      return log.error.mock.calls[0][1] as string;
    };
    expect(await check("UNREACHABLE")).toContain("did not answer");
    expect(await check("SIGN_IN_REJECTED")).toContain("rejected the sign-in");
  });

  it("only production keeps codes out of responses", () => {
    expect(ENVIRONMENT_RULES.production.revealCodes).toBe(false);
    expect(ENVIRONMENT_RULES.staging.revealCodes).toBe(true);
    expect(ENVIRONMENT_RULES.local.revealCodes).toBe(true);
  });
});
