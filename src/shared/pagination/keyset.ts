import { CursorPosition } from "./Cursor";

/**
 * The database filter for "after this cursor" in newest-first order:
 * time strictly earlier, or the same time and a smaller id.
 */
export const keysetAfter = (after: CursorPosition | null, timeField = "created_at", idField = "id") =>
  after ? { OR: [{ [timeField]: { lt: after.at } }, { [timeField]: after.at, [idField]: { lt: after.id } }] } : {};
