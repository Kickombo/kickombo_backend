import { PrismaClient } from "@/prisma/generated/client";
import { CodePurpose, StoredCode } from "../domain";
import { CodeRepository, CreateCodeData } from "../ports";

export class PrismaCodeRepository implements CodeRepository {
  constructor(private prisma: PrismaClient) {}

  async create(data: CreateCodeData): Promise<void> {
    await this.prisma.verificationCode.create({
      data: { user_id: data.user_id, type: data.purpose, code: data.code_hash, expires_at: data.expires_at },
    });
  }

  async findActive(userId: string, purpose: CodePurpose, now: Date): Promise<StoredCode | null> {
    const row = await this.prisma.verificationCode.findFirst({
      where: { user_id: userId, type: purpose, is_used: false, expires_at: { gt: now } },
      orderBy: { created_at: "desc" },
    });
    return row && { id: row.id, code_hash: row.code, attempts: row.attempts, expires_at: row.expires_at, created_at: row.created_at };
  }

  async lastIssuedAt(userId: string, purpose: CodePurpose): Promise<Date | null> {
    const row = await this.prisma.verificationCode.findFirst({
      where: { user_id: userId, type: purpose },
      orderBy: { created_at: "desc" },
      select: { created_at: true },
    });
    return row?.created_at ?? null;
  }

  async recordFailedAttempt(id: string): Promise<number> {
    const row = await this.prisma.verificationCode.update({ where: { id }, data: { attempts: { increment: 1 } }, select: { attempts: true } });
    return row.attempts;
  }

  async markUsed(id: string): Promise<void> {
    await this.prisma.verificationCode.update({ where: { id }, data: { is_used: true } });
  }

  async voidAll(userId: string, purpose: CodePurpose): Promise<void> {
    await this.prisma.verificationCode.updateMany({ where: { user_id: userId, type: purpose, is_used: false }, data: { is_used: true } });
  }
}
