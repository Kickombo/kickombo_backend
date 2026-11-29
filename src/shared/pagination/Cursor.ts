import { AppError, ErrorCode } from "@/errors";

/** A position in a newest-first list: the item's time, and its id to break ties */
export interface CursorPosition {
  at: Date;
  id: string;
}

/**
 * Opaque page cursors. Clients pass back what they were given and never
 * build one, so the format can change without breaking them.
 */
export class Cursor {
  static encode({ at, id }: CursorPosition): string {
    return Buffer.from(JSON.stringify([at.toISOString(), id])).toString("base64url");
  }

  static decode(cursor: string): CursorPosition {
    try {
      const [at, id] = JSON.parse(Buffer.from(cursor, "base64url").toString("utf8"));
      const date = new Date(at);
      if (typeof id !== "string" || Number.isNaN(date.getTime())) throw new Error();
      return { at: date, id };
    } catch {
      throw new AppError(ErrorCode.VALIDATION_FAILED, { details: [{ field: "after", rule: "cursor" }] });
    }
  }
}
