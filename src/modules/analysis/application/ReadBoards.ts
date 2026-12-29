import { Settings } from "@/shared/settings";
import { BoardView, FormationShape, FormationSlot } from "../domain";
import { BoardRepository } from "../ports";
import { formationLimits } from "./analysisSettings";

/** Boards for kicks, and the shapes a fan can start from */
export class ReadBoards {
  constructor(
    private boards: BoardRepository,
    private settings: Settings
  ) {}

  async byKickIds(kickIds: string[]): Promise<Map<string, BoardView>> {
    const rows = await this.boards.byKickIds([...new Set(kickIds)]);
    return new Map(rows.map((b) => [b.kick_id, b]));
  }

  /** Each allowed shape with its starting positions, so web and mobile draw the same board */
  async presets(): Promise<{ formation: string; slots: FormationSlot[] }[]> {
    const { formations } = await formationLimits(this.settings);
    return formations.map((f) => ({ formation: f, slots: FormationShape.parse(f)!.startingSlots() }));
  }
}
