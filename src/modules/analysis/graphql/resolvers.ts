import { AppError, ErrorCode } from "@/errors";
import { BatchLoader, GraphQLContext } from "@/shared/graphql";
import { PostFormation, PostFormationInput, ReadBoards } from "../application";
import { BoardView } from "../domain";
import { AnalysisKicks, TeamCatalog } from "../ports";

const signedIn = (context: GraphQLContext): string => {
  if (!context.user) throw new AppError(ErrorCode.AUTH_TOKEN_MISSING);
  return context.user.id;
};

/** GraphQL transport for analysis boards */
export const analysisResolvers = (post: PostFormation, read: ReadBoards, kicks: AnalysisKicks, teams: TeamCatalog) => {
  const kickBoards = new BatchLoader((kickIds: string[]) => read.byKickIds(kickIds));
  const teamLoader = new BatchLoader(async (ids: string[]) => new Map((await teams.byIds(ids)).map((t) => [t.id, t])));

  return {
    Kick: {
      board: (kick: { id: string; type: string; deleted: boolean }) =>
        kick.type === "ANALYSIS" && !kick.deleted ? kickBoards.load(kick.id) : null,
    },
    AnalysisBoard: {
      caption: (board: BoardView) => board.data.caption,
      team_color: (board: BoardView) => board.data.team_color,
      slots: (board: BoardView) => board.data.slots,
      team: (board: BoardView) => (board.team_id ? teamLoader.load(board.team_id) : null),
    },
    Query: {
      formationPresets: () => read.presets(),
    },
    Mutation: {
      postFormation: async (_: unknown, args: PostFormationInput, context: GraphQLContext) => {
        const userId = signedIn(context);
        const kickId = await post.execute(userId, args);
        return (await kicks.views([kickId], userId))[0];
      },
    },
  };
};
