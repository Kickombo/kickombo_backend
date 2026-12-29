import { Page, PageRequest, Pager } from "@/shared/pagination";
import { FeedEntry, FeedKind, ProfileTab } from "../domain";
import { FeedQuery, KickRenderer, People } from "../ports";

export interface FeedItem<K, P> {
  id: string;
  kick: K;
  /** Who rekicked it, when this line is a rekick */
  rekicked_by: P | null;
  at: string;
}

/** Builds a feed page: the query picks entries, the kicks module renders them */
export class GetFeed<K extends { id: string }, P extends { id: string }> {
  constructor(private query: FeedQuery, private kicks: KickRenderer<K>, private people: People<P>) {}

  async feed(kind: FeedKind, viewerId: string | null, page: PageRequest): Promise<Page<FeedItem<K, P>>> {
    const pager = new Pager(page);
    return this.build(pager, await this.query.feed(kind, viewerId, pager.after, pager.fetchSize), viewerId);
  }

  async matchThread(matchId: string, viewerId: string | null, page: PageRequest): Promise<Page<FeedItem<K, P>>> {
    const pager = new Pager(page);
    return this.build(pager, await this.query.matchThread(matchId, viewerId, pager.after, pager.fetchSize), viewerId);
  }

  async userKicks(userId: string, viewerId: string | null, page: PageRequest, tab: ProfileTab = "KICKS"): Promise<Page<FeedItem<K, P>>> {
    const pager = new Pager(page);
    return this.build(pager, await this.query.userKicks(userId, viewerId, pager.after, pager.fetchSize, tab), viewerId);
  }

  private async build(pager: Pager, entries: FeedEntry[], viewerId: string | null): Promise<Page<FeedItem<K, P>>> {
    const rekickers = [...new Set(entries.map((e) => e.rekicked_by).filter((id): id is string => Boolean(id)))];
    const [kicks, people] = await Promise.all([
      this.kicks.views([...new Set(entries.map((e) => e.kick_id))], viewerId ?? undefined),
      this.people.summaries(rekickers),
    ]);
    const kickById = new Map(kicks.map((k) => [k.id, k]));
    const personById = new Map(people.map((p) => [p.id, p]));

    // The cursor comes from the last entry fetched, so a kick that vanished meanwhile never breaks paging
    const page = pager.page(entries, (e) => ({ at: e.at, id: e.entry_id }));
    return {
      next_cursor: page.next_cursor,
      items: page.items
        .filter((e) => kickById.has(e.kick_id))
        .map((e) => ({
          id: e.entry_id,
          kick: kickById.get(e.kick_id)!,
          rekicked_by: e.rekicked_by ? personById.get(e.rekicked_by) ?? null : null,
          at: e.at.toISOString(),
        })),
    };
  }
}
