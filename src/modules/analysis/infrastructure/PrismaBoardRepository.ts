import { Prisma, PrismaClient } from "@/prisma/generated/client";
import { BoardView, FORMATION_SCHEMA_VERSION, FormationBoardData } from "../domain";
import { BoardRepository, NewBoard } from "../ports";

const SELECT = { id: true, kick_id: true, kind: true, schema_version: true, formation: true, team_id: true, data: true } as const;

export class PrismaBoardRepository implements BoardRepository {
  constructor(private prisma: PrismaClient) {}

  async create(board: NewBoard): Promise<BoardView> {
    const row = await this.prisma.analysisBoard.create({
      data: {
        kick_id: board.kick_id,
        sport_id: board.sport_id,
        team_id: board.team_id,
        kind: "FORMATION",
        formation: board.formation,
        schema_version: FORMATION_SCHEMA_VERSION,
        data: board.data as unknown as Prisma.InputJsonValue,
      },
      select: SELECT,
    });
    return toView(row);
  }

  async byKickIds(kickIds: string[]): Promise<BoardView[]> {
    if (!kickIds.length) return [];
    return (await this.prisma.analysisBoard.findMany({ where: { kick_id: { in: kickIds } }, select: SELECT })).map(toView);
  }
}

const toView = (row: { id: string; kick_id: string; kind: "FORMATION"; schema_version: number; formation: string | null; team_id: string | null; data: Prisma.JsonValue }): BoardView => ({
  ...row,
  data: row.data as unknown as FormationBoardData,
});
