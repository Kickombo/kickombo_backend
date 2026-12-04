import { describe, expect, it } from "vitest";
import { Cursor, Pager, compareNewestFirst } from "@/shared/pagination";

type Row = { at: Date; id: string };
const t0 = Date.parse("2026-11-29T12:00:00Z");
// 25 rows, several sharing a timestamp, to exercise the id tie-break
const rows: Row[] = Array.from({ length: 25 }, (_, i) => ({ at: new Date(t0 - Math.floor(i / 3) * 1000), id: `id-${String(i).padStart(2, "0")}` }))
  .sort(compareNewestFirst);

const fetchPage = (after: string | null, first: number) => {
  const pager = new Pager({ first, after });
  return pager.page(rows.filter((r) => pager.isAfterCursor(r)).slice(0, pager.fetchSize), (r) => r);
};

describe("Pager", () => {
  it("walks every row exactly once, across ties", () => {
    const seen: string[] = [];
    let cursor: string | null = null;
    do {
      const page = fetchPage(cursor, 7);
      seen.push(...page.items.map((r) => r.id));
      cursor = page.next_cursor;
    } while (cursor);
    expect(seen).toEqual(rows.map((r) => r.id));
  });

  it("clamps the page size between 1 and 50, default 20", () => {
    expect(new Pager().size).toBe(20);
    expect(new Pager({ first: 500 }).size).toBe(50);
    expect(new Pager({ first: 0 }).size).toBe(1);
  });

  it("rejects a cursor it didn't make", () => {
    expect(() => new Pager({ after: "nonsense" })).toThrowError();
    const ok = Cursor.encode({ at: new Date(t0), id: "x" });
    expect(Cursor.decode(ok)).toEqual({ at: new Date(t0), id: "x" });
  });
});
