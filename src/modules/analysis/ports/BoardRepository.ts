import { BoardView, FormationBoardData } from "../domain";

export interface NewBoard {
  kick_id: string;
  sport_id: string;
  team_id: string | null;
  formation: string;
  data: FormationBoardData;
}

/** Stores analysis boards; one per ANALYSIS kick */
export interface BoardRepository {
  create(board: NewBoard): Promise<BoardView>;
  byKickIds(kickIds: string[]): Promise<BoardView[]>;
}
