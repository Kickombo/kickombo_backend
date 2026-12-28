/** What one email says, already in the recipient's language. EmailTemplate turns it into HTML and plain text */
export interface EmailContent {
  subject: string;
  /** Shown beside the subject in the inbox list, hidden in the email itself */
  preview: string;
  heading: string;
  /** Paragraphs before the code */
  intro: string[];
  /** A one-time code, shown large */
  code?: string;
  /** Paragraphs after the code (expiry, "ignore this if...") */
  outro: string[];
}

/** One email in both forms; mail apps that can't show HTML show the text */
export interface RenderedEmail {
  subject: string;
  text: string;
  html: string;
}
