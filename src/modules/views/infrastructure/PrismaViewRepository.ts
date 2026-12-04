import { PrismaClient } from "@/prisma/generated/client";
import { ViewRepository } from "../ports";

export class PrismaViewRepository implements ViewRepository {
  constructor(private prisma: PrismaClient) {}

  async record(viewerId: string, kickIds: string[], day: string): Promise<number> {
    // One statement: new person-kick-day rows only, and the totals moved for exactly those.
    // Reads kicks only to skip the viewer's own and deleted kicks
    const [row] = await this.prisma.$queryRaw<{ added: number }[]>`
      WITH added AS (
        INSERT INTO kick_views (kick_id, viewer_id, day)
        SELECT k.id, ${viewerId}, ${day}::date FROM kicks k
        WHERE k.id = ANY(${kickIds}::text[]) AND k.author_id <> ${viewerId} AND k.deleted_at IS NULL
        ON CONFLICT DO NOTHING
        RETURNING kick_id
      ), counted AS (
        UPDATE kicks SET view_count = view_count + 1 WHERE id IN (SELECT kick_id FROM added) RETURNING id
      )
      SELECT count(*)::int AS added FROM counted`;
    return row?.added ?? 0;
  }

  async clearBefore(day: string): Promise<void> {
    await this.prisma.$executeRaw`DELETE FROM kick_views WHERE day < ${day}::date`;
  }

  async counts(kickIds: string[]): Promise<Map<string, number>> {
    if (!kickIds.length) return new Map();
    const rows = await this.prisma.kick.findMany({ where: { id: { in: kickIds } }, select: { id: true, view_count: true } });
    return new Map(rows.map((r) => [r.id, r.view_count]));
  }
}
