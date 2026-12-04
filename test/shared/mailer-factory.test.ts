import { describe, expect, it, vi } from "vitest";
import { LogMailer, MailerFactory, SmtpMailer } from "@/shared/mail";

describe("MailerFactory", () => {
  const log = { info: vi.fn() };

  it("logs instead of sending when SMTP is missing or still the placeholder", () => {
    expect(MailerFactory.create({}, log)).toBeInstanceOf(LogMailer);
    expect(MailerFactory.create({ EMAIL_HOST: "smtp.example.com", EMAIL_FROM: "x" }, log)).toBeInstanceOf(LogMailer);
  });

  it("sends over SMTP when it is configured", () => {
    expect(MailerFactory.create({ EMAIL_HOST: "smtp.mailgun.org", EMAIL_FROM: "Kickombo <no-reply@kickombo.com>" }, log)).toBeInstanceOf(SmtpMailer);
  });

  it("the log mailer records the whole message", async () => {
    const info = vi.fn();
    await new LogMailer({ info }).send({ to: "a@b.c", subject: "S", text: "code 123456" });
    expect(info).toHaveBeenCalledWith({ mail: { to: "a@b.c", subject: "S", text: "code 123456" } }, expect.stringContaining("a@b.c"));
  });
});
