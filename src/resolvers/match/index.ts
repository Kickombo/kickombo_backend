import { Match as MatchRow } from "@/prisma/generated/client";

export const Match = {
  start_time: (match: MatchRow) => match.start_time.toISOString(),
};
