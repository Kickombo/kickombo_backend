import { PrismaClient } from "@/prisma/generated/client";
import { Account, AccountWithPassword } from "../domain";
import { AccountRepository, CreateAccountData } from "../ports";
import { ACCOUNT_SELECT } from "./accountSelect";

export class PrismaAccountRepository implements AccountRepository {
  constructor(private prisma: PrismaClient) {}

  findById(id: string): Promise<Account | null> {
    return this.prisma.user.findUnique({ where: { id }, select: ACCOUNT_SELECT });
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
