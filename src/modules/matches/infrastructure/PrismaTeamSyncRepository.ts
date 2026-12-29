import { PrismaClient } from "@/prisma/generated/client";
import { ProviderTeam, shortCode } from "../domain";
import { SaveTeamsResult, TeamSyncDue, TeamSyncRepository } from "../ports";

const FIELDS = ["name", "short_code", "country", "logo_url"] as const;

/** Teams matched by the provider's ids. A value the provider leaves out never erases ours */
export class PrismaTeamSyncRepository implements TeamSyncRepository {
  constructor(private prisma: PrismaClient) {}

  async claim(competitionId: string, due: TeamSyncDue): Promise<boolean> {
    const first = await this.prisma.teamSync.createMany({
      data: [{ competition_external_id: competitionId, attempted_at: due.now }],
      skipDuplicates: true,
    });
    if (first.count) return true;
    const again = await this.prisma.teamSync.updateMany({
      where: {
        competition_external_id: competitionId,
        attempted_at: { lte: due.attemptedBefore },
        OR: [{ synced_at: null }, { synced_at: { lte: due.syncedBefore } }],
      },
      data: { attempted_at: due.now },
    });
    return again.count > 0;
  }

  async save(teams: ProviderTeam[]): Promise<SaveTeamsResult> {
    if (!teams.length) return { created: 0, updated: 0 };
    const sport = await this.prisma.sport.upsert({ where: { slug: "football" }, create: { slug: "football", name: "Football" }, update: {}, select: { id: true } });
    const rows = await this.prisma.team.findMany({ where: { external_id: { in: teams.map((team) => team.external_id) } } });
    const known = new Map(rows.map((row) => [row.external_id, row]));

    // skipDuplicates: the match sync may add the same team at the same moment
    const { count: created } = await this.prisma.team.createMany({
      data: teams.filter((team) => !known.has(team.external_id)).map((team) => ({
        external_id: team.external_id, sport_id: sport.id, name: team.name, short_code: team.short_code ?? shortCode(team.name),
        country: team.country ?? null, logo_url: team.logo_url ?? null,
      })),
      skipDuplicates: true,
    });

    let updated = 0;
    for (const team of teams) {
      const row = known.get(team.external_id);
      if (!row) continue;
      const changes = Object.fromEntries(FIELDS.filter((f) => team[f] && team[f] !== row[f]).map((f) => [f, team[f]]));
      if (!Object.keys(changes).length) continue;
      await this.prisma.team.update({ where: { id: row.id }, data: changes });
      updated++;
    }
    return { created, updated };
  }

  async finish(competitionId: string, at: Date): Promise<void> {
    await this.prisma.teamSync.update({ where: { competition_external_id: competitionId }, data: { synced_at: at } });
  }
}
