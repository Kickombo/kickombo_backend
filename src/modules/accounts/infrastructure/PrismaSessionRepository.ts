import { PrismaClient } from "@/prisma/generated/client";
import { Session } from "../domain";
import { CreateSessionData, RotateSessionData, SessionRepository } from "../ports";

// The sessions columns that make up a Session; never the token hashes
const SESSION_SELECT = {
  id: true,
  user_id: true,
  user_agent: true,
  expires_at: true,
  revoked_at: true,
  last_used_at: true,
  created_at: true,
} as const;

export class PrismaSessionRepository implements SessionRepository {
  constructor(private prisma: PrismaClient) {}

  create(data: CreateSessionData): Promise<Session> {
    return this.prisma.session.create({ data, select: SESSION_SELECT });
  }

  findById(id: string): Promise<Session | null> {
    return this.prisma.session.findUnique({ where: { id }, select: SESSION_SELECT });
  }

  findByTokenHash(hash: string): Promise<Session | null> {
    return this.prisma.session.findUnique({ where: { refresh_token_hash: hash }, select: SESSION_SELECT });
  }

  findByPreviousTokenHash(hash: string): Promise<Session | null> {
    return this.prisma.session.findUnique({ where: { previous_token_hash: hash }, select: SESSION_SELECT });
  }

  async rotate(id: string, data: RotateSessionData): Promise<boolean> {
    const { count } = await this.prisma.session.updateMany({
      where: { id, refresh_token_hash: data.current_hash, revoked_at: null },
      data: {
        refresh_token_hash: data.next_hash,
        previous_token_hash: data.current_hash,
        expires_at: data.expires_at,
        last_used_at: data.used_at,
      },
    });
    return count === 1;
  }

  async revoke(id: string, at: Date): Promise<void> {
    await this.prisma.session.updateMany({ where: { id, revoked_at: null }, data: { revoked_at: at } });
  }

  async revokeAllForUser(userId: string, at: Date): Promise<void> {
    await this.prisma.session.updateMany({ where: { user_id: userId, revoked_at: null }, data: { revoked_at: at } });
  }

  listActive(userId: string, now: Date): Promise<Session[]> {
    return this.prisma.session.findMany({
      where: { user_id: userId, revoked_at: null, expires_at: { gt: now } },
      orderBy: { created_at: "desc" },
      select: SESSION_SELECT,
    });
  }
}
