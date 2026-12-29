import { EmailTheme as T } from "./EmailTheme";
import { escapeHtml as e } from "./escapeHtml";
import { EmailContent } from "./EmailContent";

export interface LayoutText {
  lang: string;
  brand: string;
  footer: string;
}

/**
 * The branded HTML shell every email shares: wordmark, card, footer.
 * Tables and inline styles, because that is what Gmail, Outlook and Apple Mail all render.
 */
export class EmailLayout {
  static html(content: EmailContent, layout: LayoutText): string {
    const paragraphs = (lines: string[]) =>
      lines.map((line) => `<p style="margin:0 0 16px;font-size:16px;line-height:24px;color:${T.soft};">${e(line)}</p>`).join("");
    const code = content.code
      ? `<div style="margin:8px 0 24px;padding:20px 0;background:${T.raised};border:1px solid ${T.line};border-radius:12px;text-align:center;font-family:${T.display};font-size:44px;font-weight:800;letter-spacing:10px;color:${T.accent};">${e(content.code)}</div>`
      : "";

    return `<!DOCTYPE html>
<html lang="${e(layout.lang)}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="color-scheme" content="dark">
<meta name="supported-color-schemes" content="dark">
<title>${e(content.subject)}</title>
<link href="${T.fonts}" rel="stylesheet">
</head>
<body style="margin:0;padding:0;background:${T.ground};">
<div style="display:none;max-height:0;overflow:hidden;opacity:0;">${e(content.preview)}</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:${T.ground};">
<tr><td align="center" style="padding:32px 16px;">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:480px;font-family:${T.body};">
<tr><td style="padding:0 4px 20px;font-family:${T.display};font-size:30px;font-weight:800;color:${T.text};">${e(layout.brand)}<span style="color:${T.accent};">.</span></td></tr>
<tr><td style="padding:32px 28px 12px;background:${T.card};border:1px solid ${T.line};border-radius:16px;">
<h1 style="margin:0 0 20px;font-family:${T.display};font-size:28px;line-height:32px;font-weight:800;color:${T.text};">${e(content.heading)}</h1>
${paragraphs(content.intro)}${code}${paragraphs(content.outro)}
</td></tr>
<tr><td style="padding:20px 4px 0;font-size:12px;line-height:18px;color:${T.muted};">${e(layout.footer)}</td></tr>
</table>
</td></tr>
</table>
</body>
</html>`;
  }

  /** The same email as plain text */
  static text(content: EmailContent, layout: LayoutText): string {
    const blocks = [content.heading, ...content.intro, ...(content.code ? [content.code] : []), ...content.outro, "--", layout.footer];
    return blocks.join("\n\n");
  }
}
