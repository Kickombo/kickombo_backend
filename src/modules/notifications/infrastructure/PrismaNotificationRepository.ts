import { Prisma, PrismaClient } from "@/prisma/generated/client";
import { CursorPosition, keysetAfter } from "@/shared/pagination";
import { MENTION_TYPES, NewNotification, NotificationFilter, NotificationView } from "../domain";
import { NotificationRepository } from "../ports";

const SELECT = {
  id: true, recipient_id: true, actor_id: true, type: true, kick_id: true, match_id: true, reaction: true, read_at: true, created_at: true,
} as const;

export class PrismaNotificationRepository implements NotificationRepository {
  constructor(private prisma: PrismaClient) {}

  async record(n: NewNotification): Promise<NotificationView | null> {
    const existing = await this.byEvent(n.event_id);
    if (existing) return existing;
    // The same person doing the same thing again doesn't notify again (decision N3)
    const repeat = await this.prisma.notification.count({
      where: { recipient_id: n.recipient_id, actor_id: n.actor_id, type: n.type, kick_id: n.kick_id, match_id: n.match_id, reaction: n.reaction },
    });
    if (repeat) return null;
    try {
      return await this.prisma.notification.create({ data: n, select: SELECT });
    } catch (error) {
      // Another process stored this event a moment ago
      if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === "P2002") return this.byEvent(n.event_id);
      throw error;
    }
  }

  list(recipientId: string, filter: NotificationFilter, after: CursorPosition | null, take: number): Promise<NotificationView[]> {
    return this.prisma.notification.findMany({
      where: { recipient_id: recipientId, ...(filter === "MENTIONS" && { type: { in: MENTION_TYPES } }), ...keysetAfter(after) },
      orderBy: [{ created_at: "desc" }, { id: "desc" }],
      take,
      select: SELECT,
    });
  }

  unreadCount(recipientId: string): Promise<number> {
    return this.prisma.notification.count({ where: { recipient_id: recipientId, read_at: null } });
  }

  async markAllRead(recipientId: string, at: Date): Promise<number> {
    return (await this.prisma.notification.updateMany({ where: { recipient_id: recipientId, read_at: null }, data: { read_at: at } })).count;
  }

  async removeForKick(kickId: string): Promise<void> {
    await this.prisma.notification.deleteMany({ where: { kick_id: kickId } });
  }

  async removeBetween(a: string, b: string): Promise<void> {
    await this.prisma.notification.deleteMany({ where: { OR: [{ actor_id: a, recipient_id: b }, { actor_id: b, recipient_id: a }] } });
  }

  async removeFrom(actorId: string, recipientId: string): Promise<void> {
    await this.prisma.notification.deleteMany({ where: { actor_id: actorId, recipient_id: recipientId } });
  }

  private byEvent(eventId: string): Promise<NotificationView | null> {
    return this.prisma.notification.findUnique({ where: { event_id: eventId }, select: SELECT });
  }
}
