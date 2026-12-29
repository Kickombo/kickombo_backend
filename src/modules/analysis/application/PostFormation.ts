import { AppError, ErrorCode } from "@/errors";
import { Settings } from "@/shared/settings";
import { FormationRules, FormationSlot } from "../domain";
import { AnalysisKicks, BoardRepository, SportCatalog, TeamCatalog } from "../ports";
import { formationLimits } from "./analysisSettings";

export interface FormationInput {
  formation: string;
  slots: FormationSlot[];
  team_id?: string | null;
  caption?: string | null;
}

export interface PostFormationInput {
  content?: string | null;
  match_id?: string | null;
  board: FormationInput;
}

const SPORT = "football";

/** Posts a formation board as an ANALYSIS kick; an invalid board is refused before anything is saved */
export class PostFormation {
  constructor(
    private boards: BoardRepository,
    private kicks: AnalysisKicks,
    private teams: TeamCatalog,
    private sports: SportCatalog,
    private settings: Settings
  ) {}

  async execute(authorId: string, input: PostFormationInput): Promise<string> {
    const board = input.board;
    const problems = FormationRules.problems(board, await formationLimits(this.settings));
    const team = board.team_id ? (await this.teams.byIds([board.team_id]))[0] : null;
    if (board.team_id && !team) problems.push({ field: "team_id", rule: "exists" });
    if (problems.length) throw new AppError(ErrorCode.VALIDATION_FAILED, { details: problems });

    const sportId = await this.sports.idBySlug(SPORT);
    // The sports list is seeded; without football nothing can be stored
    if (!sportId) throw new AppError(ErrorCode.INTERNAL_ERROR);

    const kickId = await this.kicks.postAnalysis(authorId, { content: input.content, match_id: input.match_id });
    try {
      await this.boards.create({
        kick_id: kickId,
        sport_id: sportId,
        team_id: team?.id ?? null,
        formation: board.formation,
        data: {
          formation: board.formation,
          // The club's colour comes from the club, never from the client
          team_color: team?.primary_color ?? null,
          caption: board.caption?.trim() || null,
          slots: [...board.slots]
            .sort((a, b) => a.index - b.index)
            .map((s) => ({ index: s.index, role: s.role, x: s.x, y: s.y, label: s.label?.trim() || null, shirt_number: s.shirt_number ?? null })),
        },
      });
    } catch (error) {
      // Don't leave an analysis kick without its board
      await this.kicks.remove(authorId, kickId);
      throw error;
    }
    return kickId;
  }
}

