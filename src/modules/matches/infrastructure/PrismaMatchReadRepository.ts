import { PrismaClient } from "@/prisma/generated/client";
import { CursorPosition, keysetAfter } from "@/shared/pagination";
import { MatchEventView, MatchView } from "../domain";
import { MatchFilter, MatchReadRepository } from "../ports";
import { MATCH_SELECT, toMatchView } from "./matchSelect";

const EVENT_SELECT = { id: true, type: true, minute: true, team_id: true, player_name: true, detail: true } as const;

export class PrismaMatchReadRepository implements MatchReadRepository {
  constructor(private prisma: PrismaClient) {}

  async list(filter: MatchFilter, after: CursorPosition | null, take: number): Promise<MatchView[]> {
    const order = filter.status === "COMPLETED" || filter.status === "CANCELLED" ? "desc" : "asc";
    const rows = await this.prisma.match.findMany({
      where: {
        status: filter.status,
        ...(filter.competition_id && { competition_id: filter.competition_id }),
        ...(filter.team_id && { OR: [{ home_team_id: filter.team_id }, { away_team_id: filter.team_id }] }),
        AND: [keysetAfter(after, "start_time", "id", order)],
      },
      orderBy: [{ start_time: order }, { id: order }],
      take,
      select: MATCH_SELECT,
    });
    return rows.map(toMatchView);
  }

  async findByIds(ids: string[]): Promise<MatchView[]> {
    if (!ids.length) return [];
    return (await this.prisma.match.findMany({ where: { id: { in: ids } }, select: MATCH_SELECT })).map(toMatchView);
  }

  events(matchId: string): Promise<MatchEventView[]> {
    return this.prisma.matchEvent.findMany({ where: { match_id: matchId }, orderBy: [{ minute: "asc" }, { created_at: "asc" }], select: EVENT_SELECT });
  }

  clock(id: string) {
    return this.prisma.match.findUnique({ where: { id }, select: { id: true, status: true, start_time: true } });
  }

  eventById(id: string): Promise<MatchEventView | null> {
    return this.prisma.matchEvent.findUnique({ where: { id }, select: EVENT_SELECT });
  }
}
