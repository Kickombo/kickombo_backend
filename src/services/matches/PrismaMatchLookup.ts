import { PrismaClient } from "@/prisma/generated/client";

/** Temporary: answers "does this match exist?" until the matches module owns that table */
export class PrismaMatchLookup {
  constructor(private prisma: PrismaClient) {}

  async exists(matchId: string): Promise<boolean> {
    return (await this.prisma.match.count({ where: { id: matchId } })) > 0;
  }
}
