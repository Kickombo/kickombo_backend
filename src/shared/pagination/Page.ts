import { Cursor, CursorPosition } from "./Cursor";

export interface Page<T> {
  items: T[];
  /** Pass as `after` for the next page; null on the last page */
  next_cursor: string | null;
}

export interface PageRequest {
  first?: number | null;
  after?: string | null;
}

const DEFAULT_SIZE = 20;
const MAX_SIZE = 50;

/**
 * Keyset pagination over (time, id), newest first. Stable under inserts:
 * new items land before the first page, so later pages never repeat or skip.
 */
export class Pager {
  readonly size: number;
  readonly after: CursorPosition | null;

  constructor(request: PageRequest = {}) {
    this.size = Math.min(Math.max(request.first ?? DEFAULT_SIZE, 1), MAX_SIZE);
    this.after = request.after ? Cursor.decode(request.after) : null;
  }

  /** Rows to fetch: one more than the page, to know whether another page exists */
  get fetchSize(): number {
    return this.size + 1;
  }

  /** True when `position` comes after the cursor in newest-first order */
  isAfterCursor(position: CursorPosition): boolean {
    if (!this.after) return true;
    const time = position.at.getTime() - this.after.at.getTime();
    return time < 0 || (time === 0 && position.id < this.after.id);
  }

  page<T>(rows: T[], positionOf: (row: T) => CursorPosition): Page<T> {
    const items = rows.slice(0, this.size);
    const last = items[items.length - 1];
    return { items, next_cursor: rows.length > this.size && last ? Cursor.encode(positionOf(last)) : null };
  }
}

/** Newest-first order, ties broken by id: the order every paged list uses */
export const compareNewestFirst = (a: CursorPosition, b: CursorPosition): number =>
  b.at.getTime() - a.at.getTime() || (a.id < b.id ? 1 : a.id > b.id ? -1 : 0);
