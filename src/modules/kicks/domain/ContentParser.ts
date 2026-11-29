// #tags: letters, digits, underscores, up to 50; @mentions follow the username rule
const HASHTAG = /(?:^|[^\p{L}\p{N}_&/])#([\p{L}\p{N}_]{1,50})/gu;
const MENTION = /(?:^|[^\p{L}\p{N}_@])@([A-Za-z0-9_]{3,30})/gu;

const unique = (values: string[]) => [...new Set(values)];

/** Reads hashtags and @mentions out of a kick's text, lower-cased and without duplicates */
export class ContentParser {
  static hashtags(content: string): string[] {
    return unique([...content.matchAll(HASHTAG)].map((m) => m[1].toLowerCase())).filter((tag) => !/^\d+$/.test(tag));
  }

  static mentions(content: string): string[] {
    return unique([...content.matchAll(MENTION)].map((m) => m[1].toLowerCase()));
  }
}
