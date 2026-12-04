import { PrismaClient } from "@/prisma/generated/client";
import { Account, AccountSummary, AccountWithPassword, Membership } from "../domain";
import { AccountRepository, CreateAccountData } from "../ports";
import { ACCOUNT_SELECT } from "./accountSelect";

export class PrismaAccountRepository implements AccountRepository {
  constructor(private prisma: PrismaClient) {}

  findById(id: string): Promise<Account | null> {
    return this.prisma.user.findUnique({ where: { id }, select: ACCOUNT_SELECT });
  }

  findByEmail(email: string): Promise<Account | null> {
    return this.prisma.user.findUnique({ where: { email }, select: ACCOUNT_SELECT });
  }

  async summaries(ids: string[]): Promise<AccountSummary[]> {
    if (!ids.length) return [];
    const rows = await this.prisma.user.findMany({
      where: { id: { in: ids } },
      select: {
        id: true, username: true, display_name: true, verification: true, tier: true, premium_until: true,
        credibility_score: true, predictions_settled: true, profile: { select: { avatar_url: true } },
      },
    });
    return rows.map(({ profile, tier, premium_until, ...row }) => ({
      ...row,
      avatar_url: profile?.avatar_url ?? null,
      is_verified: Membership.isVerified({ tier, premium_until, verification: row.verification }),
      is_premium: Membership.isPremium({ tier, premium_until, verification: row.verification }),
    }));
  }

  async idsByUsernames(usernames: string[]): Promise<Map<string, string>> {
    if (!usernames.length) return new Map();
    const rows = await this.prisma.user.findMany({ where: { username: { in: usernames } }, select: { id: true, username: true } });
    return new Map(rows.map((row) => [row.username, row.id]));
  }

  async setSuspended(id: string, at: Date | null): Promise<boolean> {
    return (await this.prisma.user.updateMany({ where: { id }, data: { suspended_at: at } })).count > 0;
  }

  profileOf(userId: string): Promise<Record<string, unknown> | null> {
    return this.prisma.profile.findUnique({ where: { user_id: userId } });
  }

  async markEmailVerified(id: string): Promise<void> {
    await this.prisma.user.update({ where: { id }, data: { email_verified: true } });
  }

  async updatePasswordHash(id: string, passwordHash: string): Promise<void> {
    await this.prisma.user.update({ where: { id }, data: { password: passwordHash } });
  }

  async findPasswordHash(id: string): Promise<string | null> {
    const row = await this.prisma.user.findUnique({ where: { id }, select: { password: true } });
    return row?.password ?? null;
  }

  async findByEmailWithPassword(email: string): Promise<AccountWithPassword | null> {
    const row = await this.prisma.user.findUnique({ where: { email }, select: { ...ACCOUNT_SELECT, password: true } });
    if (!row) return null;
    const { password, ...account } = row;
    return { ...account, password_hash: password };
  }

  async existsWithEmailOrUsername(email: string, username: string): Promise<boolean> {
    const count = await this.prisma.user.count({ where: { OR: [{ email }, { username }] } });
    return count > 0;
  }

  create(data: CreateAccountData): Promise<Account> {
    return this.prisma.user.create({
      data: { email: data.email, username: data.username, display_name: data.display_name, password: data.password_hash },
      select: ACCOUNT_SELECT,
    });
  }
}
