import { PrismaClient } from "@/prisma/generated/client";
import { ProviderFixture, ProviderTeam } from "../domain";
import { MatchSyncRepository, SaveResult } from "../ports";

const HOUR = 3_600_000;

/** Upserts provider data by the provider's ids, so repeated polls never duplicate anything */
export class PrismaMatchSyncRepository implements MatchSyncRepository {
  constructor(private prisma: PrismaClient) {}

  save(fixture: ProviderFixture): Promise<SaveResult> {
    return this.prisma.$transaction(async (tx) => {
      const sport = await tx.sport.upsert({ where: { slug: "football" }, create: { slug: "football", name: "Football" }, update: {}, select: { id: true } });
      const c = fixture.competition;
      const competition = await tx.competition.upsert({
        where: { external_id: c.external_id },
        create: { external_id: c.external_id, sport_id: sport.id, name: c.name, short_name: c.short_name ?? null, country: c.country ?? null, logo_url: c.logo_url ?? null },
        update: { name: c.name, ...(c.logo_url && { logo_url: c.logo_url }) },
        select: { id: true },
      });
      const team = async (t: ProviderTeam) =>
        (await tx.team.upsert({
          where: { external_id: t.external_id },
          create: { external_id: t.external_id, sport_id: sport.id, name: t.name, short_code: t.short_code ?? null, country: t.country ?? null, logo_url: t.logo_url ?? null },
          update: { name: t.name, ...(t.logo_url && { logo_url: t.logo_url }) },
          select: { id: true },
        })).id;
      const [homeId, awayId] = [await team(fixture.home), await team(fixture.away)];

      const before = await tx.match.findUnique({ where: { external_id: fixture.external_id } });
      const data = {
        competition_id: competition.id, season: fixture.season ?? null, round: fixture.round ?? null,
        home_team_id: homeId, away_team_id: awayId, start_time: fixture.start_time, status: fixture.status,
        minute: fixture.status === "LIVE" ? fixture.minute : null, home_score: fixture.home_score, away_score: fixture.away_score,
      };
      const match = before
        ? await tx.match.update({ where: { id: before.id }, data })
        : await tx.match.create({ data: { external_id: fixture.external_id, ...data } });

      const known = new Set((await tx.matchEvent.findMany({ where: { match_id: match.id }, select: { external_id: true } })).map((e) => e.external_id));
      const teamIds: Record<string, string> = { [fixture.home.external_id]: homeId, [fixture.away.external_id]: awayId };
      const fresh = fixture.events.filter((e) => !known.has(e.external_id));
      const created: { id: string }[] = [];
      for (const e of fresh) {
        created.push(await tx.matchEvent.create({
          data: {
            external_id: e.external_id, match_id: match.id, type: e.type, minute: e.minute,
            team_id: e.team_external_id ? teamIds[e.team_external_id] ?? null : null, player_name: e.player_name, detail: e.detail,
          },
          select: { id: true },
        }));
      }

      const changed =
        !before ||
        before.status !== match.status || before.minute !== match.minute ||
        before.home_score !== match.home_score || before.away_score !== match.away_score ||
        before.start_time.getTime() !== match.start_time.getTime();
      return {
        match_id: match.id,
        changed,
        became_completed: match.status === "COMPLETED" && before?.status !== "COMPLETED",
        new_event_ids: created.map((e) => e.id),
      };
    });
  }

  async inPlay(now: Date, kickoffWindowMinutes: number): Promise<string[]> {
    const rows = await this.prisma.match.findMany({
      where: {
        external_id: { not: null },
        OR: [
          { status: "LIVE" },
          // About to start, or started recently and not marked finished yet
          { status: "UPCOMING", start_time: { lte: new Date(now.getTime() + kickoffWindowMinutes * 60_000), gte: new Date(now.getTime() - 3 * HOUR) } },
        ],
      },
      select: { external_id: true },
    });
    return rows.map((r) => r.external_id!);
  }
}
