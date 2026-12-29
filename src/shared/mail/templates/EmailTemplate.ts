import { Locale, t } from "@/messages";
import { EmailContent, RenderedEmail } from "./EmailContent";
import { EmailLayout } from "./EmailLayout";

/** Wraps any email's content in Kickombo's layout, as HTML and as plain text */
export class EmailTemplate {
  static render(content: EmailContent, locale: Locale): RenderedEmail {
    const layout = { lang: locale, brand: t("mail.BRAND", {}, locale), footer: t("mail.FOOTER", {}, locale) };
    return { subject: content.subject, text: EmailLayout.text(content, layout), html: EmailLayout.html(content, layout) };
  }
}
