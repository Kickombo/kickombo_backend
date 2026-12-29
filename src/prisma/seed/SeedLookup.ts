import { PrismaClient } from "@/prisma/generated/client";
import { t } from "@/messages";
import { seedTeamExternalId } from "./seedTeams";

/**
 * Resolves seeded rows by their natural keys so seeders can reference
 * each other's data without passing ids around.
 */
export class SeedLookup {
  private cache = new Map<string, string>();

  constructor(private prisma: PrismaClient) {}

  async userId(username: string): Promise<string> {
    return this.cached(`user:${username}`, async () => {
      const user = await this.prisma.user.findUniqueOrThrow({ where: { username } });
      return user.id;
    });
  }

  async sportId(slug: string): Promise<string> {
    return this.cached(`sport:${slug}`, async () => {
      const sport = await this.prisma.sport.findUniqueOrThrow({ where: { slug } });
      return sport.id;
    });
  }

  async competitionId(externalId: string): Promise<string> {
    return this.cached(`competition:${externalId}`, async () => {
      const competition = await this.prisma.competition.findUniqueOrThrow({
        where: { external_id: externalId },
      });
      return competition.id;
    });
  }

  async teamId(shortCode: string): Promise<string> {
    return this.cached(`team:${shortCode}`, async () => {
      const team = await this.prisma.team.findUniqueOrThrow({
        where: { external_id: seedTeamExternalId(shortCode) },
      });
      return team.id;
    });
  }

  async matchId(externalId: string): Promise<string> {
    return this.cached(`match:${externalId}`, async () => {
      const match = await this.prisma.match.findUniqueOrThrow({
        where: { external_id: externalId },
      });
      return match.id;
    });
  }

  // Kicks have no natural key, so seeders register the ones others refer to
  rememberKick(key: string, id: string): void {
    this.cache.set(`kick:${key}`, id);
  }

  kickId(key: string): string {
    const id = this.cache.get(`kick:${key}`);
    if (!id) throw new Error(t("log.SEED_KICK_MISSING", { key }));
    return id;
  }

  private async cached(key: string, load: () => Promise<string>): Promise<string> {
    const hit = this.cache.get(key);
    if (hit) return hit;
    const id = await load();
    this.cache.set(key, id);
    return id;
  }
}
