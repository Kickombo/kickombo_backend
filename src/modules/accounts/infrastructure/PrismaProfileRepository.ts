import { PrismaClient } from "@/prisma/generated/client";
import { Membership, ProfileEdit, ProfileView } from "../domain";
import { ProfileRepository } from "../ports";

const SELECT = {
  id: true, username: true, display_name: true, verification: true, tier: true, premium_until: true, created_at: true,
  profile: { select: { avatar_url: true, cover_url: true, bio: true, location: true, website: true } },
  favorite_teams: { select: { team_id: true }, orderBy: { created_at: "asc" } },
} as const;

type Row = {
  id: string; username: string; display_name: string; verification: ProfileView["verification"]; tier: "REGULAR" | "PREMIUM"; premium_until: Date | null; created_at: Date;
  profile: { avatar_url: string | null; cover_url: string | null; bio: string | null; location: string | null; website: string | null } | null;
  favorite_teams: { team_id: string }[];
};

const view = (row: Row): ProfileView => ({
  id: row.id,
  username: row.username,
  display_name: row.display_name,
  avatar_url: row.profile?.avatar_url ?? null,
  cover_url: row.profile?.cover_url ?? null,
  bio: row.profile?.bio ?? null,
  location: row.profile?.location ?? null,
  website: row.profile?.website ?? null,
  verification: row.verification,
  is_verified: Membership.isVerified(row),
  is_premium: Membership.isPremium(row),
  joined_at: row.created_at.toISOString(),
  favourite_team_ids: row.favorite_teams.map((t) => t.team_id),
});

export class PrismaProfileRepository implements ProfileRepository {
  constructor(private prisma: PrismaClient) {}

  async byUsername(username: string): Promise<ProfileView | null> {
    const row = await this.prisma.user.findUnique({ where: { username }, select: SELECT });
    return row && view(row);
  }

  async byId(id: string): Promise<ProfileView | null> {
    const row = await this.prisma.user.findUnique({ where: { id }, select: SELECT });
    return row && view(row);
  }

  async update(userId: string, edit: ProfileEdit): Promise<void> {
    // Empty text is stored as no value
    const profile = Object.fromEntries(
      (["bio", "location", "website"] as const).filter((k) => edit[k] !== undefined).map((k) => [k, edit[k] || null])
    );
    await this.prisma.$transaction(async (tx) => {
      if (edit.display_name) await tx.user.update({ where: { id: userId }, data: { display_name: edit.display_name } });
      if (Object.keys(profile).length) {
        await tx.profile.upsert({ where: { user_id: userId }, create: { user_id: userId, ...profile }, update: profile });
      }
    });
  }

  async imagesInUse(urls: string[]): Promise<Set<string>> {
    if (!urls.length) return new Set();
    const rows = await this.prisma.profile.findMany({
      where: { OR: [{ avatar_url: { in: urls } }, { cover_url: { in: urls } }] },
      select: { avatar_url: true, cover_url: true },
    });
    const wanted = new Set(urls);
    return new Set(rows.flatMap((r) => [r.avatar_url, r.cover_url]).filter((u): u is string => !!u && wanted.has(u)));
  }

  async setImage(userId: string, field: "avatar_url" | "cover_url", url: string): Promise<void> {
    await this.prisma.profile.upsert({ where: { user_id: userId }, create: { user_id: userId, [field]: url }, update: { [field]: url } });
  }

  async setFavouriteTeams(userId: string, teamIds: string[]): Promise<void> {
    await this.prisma.$transaction([
      this.prisma.teamUser.deleteMany({ where: { user_id: userId } }),
      // Distinct times keep the order the clubs were picked in
      this.prisma.teamUser.createMany({ data: teamIds.map((team_id, i) => ({ user_id: userId, team_id, created_at: new Date(Date.now() + i) })) }),
    ]);
  }
}
