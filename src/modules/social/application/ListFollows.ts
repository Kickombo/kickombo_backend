import { Page, PageRequest, Pager } from "@/shared/pagination";
import { FollowRepository, People } from "../ports";

export interface FollowItem<P> {
  user: P;
  followed_at: string;
  /** Whether the viewer follows this person; null when signed out */
  followed_by_viewer: boolean | null;
}

/** A person's followers or the people they follow, newest first */
export class ListFollows<P extends { id: string }> {
  constructor(private follows: FollowRepository, private people: { summaries(ids: string[]): Promise<P[]> }) {}

  async execute(userId: string, direction: "followers" | "following", page: PageRequest, viewerId?: string): Promise<Page<FollowItem<P>>> {
    const pager = new Pager(page);
    const rows = await this.follows.list(userId, direction, pager.after, pager.fetchSize);
    const ids = rows.map((r) => r.user_id);
    const [summaries, viewerFollows] = await Promise.all([
      this.people.summaries(ids),
      viewerId ? this.follows.followedBy(viewerId, ids) : Promise.resolve(null),
    ]);
    const byId = new Map(summaries.map((s) => [s.id, s]));

    const items = rows
      .filter((r) => byId.has(r.user_id))
      .map((r) => ({
        user: byId.get(r.user_id)!,
        followed_at: r.followed_at.toISOString(),
        followed_by_viewer: viewerFollows ? viewerFollows.has(r.user_id) : null,
      }));
    return pager.page(items, (item) => ({ at: new Date(item.followed_at), id: item.user.id }));
  }
}
