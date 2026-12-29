import { CursorPosition } from "./Cursor";

/**
 * The database filter for "after this cursor": in newest-first order ("desc")
 * time strictly earlier, or the same time and a smaller id; "asc" mirrors it.
 */
export const keysetAfter = (after: CursorPosition | null, timeField = "created_at", idField = "id", order: "desc" | "asc" = "desc") => {
  if (!after) return {};
  const op = order === "desc" ? "lt" : "gt";
  return { OR: [{ [timeField]: { [op]: after.at } }, { [timeField]: after.at, [idField]: { [op]: after.id } }] };
};
