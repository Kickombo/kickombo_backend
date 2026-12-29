import { Page, PageRequest, Pager } from "@/shared/pagination";
import { NotificationFilter, NotificationView } from "../domain";
import { NotificationRepository } from "../ports";

export class ReadNotifications {
  constructor(
    private notifications: NotificationRepository,
    private now: () => Date = () => new Date()
  ) {}

  async list(recipientId: string, filter: NotificationFilter, page: PageRequest): Promise<Page<NotificationView>> {
    const pager = new Pager(page);
    const rows = await this.notifications.list(recipientId, filter, pager.after, pager.fetchSize);
    return pager.page(rows, (n) => ({ at: n.created_at, id: n.id }));
  }

  unreadCount(recipientId: string): Promise<number> {
    return this.notifications.unreadCount(recipientId);
  }

  /** Opening Notifications reads them all (decision N6) */
  markAllRead(recipientId: string): Promise<number> {
    return this.notifications.markAllRead(recipientId, this.now());
  }
}
