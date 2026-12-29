import { describe, expect, it, vi } from "vitest";
import { LogMailer, MailerFactory, MailHealth, SmtpMailer } from "@/shared/mail";

const smtp = {
  MAIL_DRIVER: "smtp" as const,
  EMAIL_FROM: "Kickombo <kickombodev@gmail.com>",
  EMAIL_HOST: "smtp.gmail.com",
  EMAIL_PORT: 465,
  EMAIL_USER: "kickombodev@gmail.com",
  EMAIL_PASS: "app-password",
};

describe("MailerFactory", () => {
  const log = { info: vi.fn() };

  it("MAIL_DRIVER=log writes to the log, whatever SMTP settings exist", () => {
    expect(MailerFactory.create({ ...smtp, MAIL_DRIVER: "log" }, log)).toBeInstanceOf(LogMailer);
    expect(MailerFactory.create({ MAIL_DRIVER: "log" }, log)).toBeInstanceOf(LogMailer);
  });

  it("MAIL_DRIVER=smtp sends over SMTP", () => {
    expect(MailerFactory.create(smtp, log)).toBeInstanceOf(SmtpMailer);
  });

  it("MAIL_DRIVER=smtp refuses to start without each required setting", () => {
    for (const name of ["EMAIL_FROM", "EMAIL_HOST", "EMAIL_USER", "EMAIL_PASS"] as const) {
      expect(() => MailerFactory.create({ ...smtp, [name]: "" }, log)).toThrow(name);
    }
  });

  it("the log mailer records the whole message", async () => {
    const info = vi.fn();
    await new LogMailer({ info }).send({ to: "a@b.c", subject: "S", text: "code 123456" });
    expect(info).toHaveBeenCalledWith({ mail: { to: "a@b.c", subject: "S", text: "code 123456" } }, expect.stringContaining("a@b.c"));
  });
});

describe("MailHealth", () => {
  const mailer = (verify: () => Promise<void>) => ({ send: vi.fn(), verify });

  it("logs that email is ready when the server accepts the sign-in", async () => {
    const log = { info: vi.fn(), error: vi.fn() };
    expect(await MailHealth.report(mailer(async () => {}), smtp, log)).toBe(true);
    expect(log.info).toHaveBeenCalledWith(expect.stringContaining("smtp.gmail.com"));
  });

  it("logs an error, without throwing, when the sign-in fails", async () => {
    const log = { info: vi.fn(), error: vi.fn() };
    const failing = mailer(async () => { throw new Error("535 bad credentials"); });
    expect(await MailHealth.report(failing, smtp, log)).toBe(false);
    expect(log.error).toHaveBeenCalled();
  });

  it("skips the check for the log driver", async () => {
    const verify = vi.fn();
    expect(await MailHealth.report(mailer(verify), { MAIL_DRIVER: "log" }, { info: vi.fn(), error: vi.fn() })).toBe(true);
    expect(verify).not.toHaveBeenCalled();
  });
});

describe("the test environment", () => {
  it("never sends real email", async () => {
    const { env } = await import("@/config");
    expect(env.MAIL_DRIVER).toBe("log");
    expect(env.EMAIL_PASS).toBe("");
  });
});
