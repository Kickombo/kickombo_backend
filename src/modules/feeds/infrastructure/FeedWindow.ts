import { Prisma } from "@/prisma/generated/client";
import { CursorPosition } from "@/shared/pagination";

const sql = Prisma.sql;

/**
 * One page of a feed: the entries after the cursor, newest first, at most `take`.
 * Applied to every part of a feed on its own (`top`) and again to the whole, so
 * each part reads only its newest page through its index rather than its whole
 * history; the whole page is always within the parts' pages.
 */
export class FeedWindow {
  constructor(private after: CursorPosition | null, private take: number) {}

  /** The newest page of one part; `entries` selects kick_id, rekicked_by, at and entry_id. */
  top(entries: Prisma.Sql): Prisma.Sql {
    return sql`(SELECT b.kick_id, b.rekicked_by, b.at, b.entry_id FROM (${entries}) b ${this.where("b")} ${this.order("b")})`;
  }

  /** The newest page of the parts together; the same kick reached two ways appears once. */
  merge(parts: Prisma.Sql[]): Prisma.Sql {
    return sql`SELECT e.kick_id, e.rekicked_by, e.at, e.entry_id FROM (${Prisma.join(parts, " UNION ")}) e ${this.order("e")}`;
  }

  // Entry ids compare with the "C" collation, so ordering and the cursor always agree
  private where(t: string): Prisma.Sql {
    if (!this.after) return Prisma.empty;
    const [at, id] = [Prisma.raw(`${t}.at`), Prisma.raw(`${t}.entry_id`)];
    return sql`WHERE ${at} < ${this.after.at} OR (${at} = ${this.after.at} AND ${id} COLLATE "C" < ${this.after.id})`;
  }

  private order(t: string): Prisma.Sql {
    return sql`ORDER BY ${Prisma.raw(`${t}.at DESC, ${t}.entry_id COLLATE "C" DESC`)} LIMIT ${this.take}`;
  }
}
