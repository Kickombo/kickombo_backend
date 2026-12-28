import { describe, expect, it } from "vitest";
import { EmailTemplate } from "@/shared/mail";

const content = {
  subject: "Your code",
  preview: "Code inside",
  heading: "Confirm your email",
  intro: ["Hi <b>Ada</b> & co, here it is:"],
  code: "482913",
  outro: ["It expires in 15 minutes."],
};

describe("EmailTemplate", () => {
  const email = EmailTemplate.render(content, "en");

  it("gives every email an HTML and a plain-text version with the same words", () => {
    expect(email.subject).toBe("Your code");
    for (const part of ["Confirm your email", "482913", "It expires in 15 minutes.", "Kickombo"]) {
      expect(email.html).toContain(part);
      expect(email.text).toContain(part);
    }
    expect(email.html).toMatch(/^<!DOCTYPE html>/);
  });

  it("escapes user text in the HTML, so a display name can't inject markup", () => {
    expect(email.html).toContain("Hi &lt;b&gt;Ada&lt;/b&gt; &amp; co");
    expect(email.html).not.toContain("<b>Ada</b>");
    expect(email.text).toContain("Hi <b>Ada</b> & co");
  });

  it("leaves the code block out when there is no code", () => {
    const plain = EmailTemplate.render({ ...content, code: undefined }, "en");
    expect(plain.html).not.toContain("letter-spacing:10px");
  });
});
