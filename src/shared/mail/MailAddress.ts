/** A sender as providers want it: "Kickombo <hi@x.com>" becomes { name: "Kickombo", email: "hi@x.com" } */
export class MailAddress {
  static parse(value: string): { name?: string; email: string } {
    const match = value.match(/^\s*"?([^"<]*?)"?\s*<([^>]+)>\s*$/);
    if (!match) return { email: value.trim() };
    const name = match[1].trim();
    return name ? { name, email: match[2].trim() } : { email: match[2].trim() };
  }
}
