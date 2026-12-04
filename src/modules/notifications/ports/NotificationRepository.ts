import { CursorPosition } from "@/shared/pagination";
import { NewNotification, NotificationFilter, NotificationView } from "../domain";

export interface NotificationRepository {
  /**
   * Stores it once per event. Returns the stored row (also when another process
   * stored it first), or null when it repeats one the recipient already has (decision N3).
   */
  record(notification: NewNotification): Promise<NotificationView | null>;
  list(recipientId: string, filter: NotificationFilter, after: CursorPosition | null, take: number): Promise<NotificationView[]>;
  unreadCount(recipientId: string): Promise<number>;
  /** Marks every unread one read; returns how many */
  markAllRead(recipientId: string, at: Date): Promise<number>;
  removeForKick(kickId: string): Promise<void>;
  /** Everything one person caused for the other, both ways */
  removeBetween(a: string, b: string): Promise<void>;
  /** Everything `actorId` caused for `recipientId` */
  removeFrom(actorId: string, recipientId: string): Promise<void>;
}
