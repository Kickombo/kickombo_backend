import { Page, PageRequest, Pager } from "@/shared/pagination";
import { MatchEventView, MatchView } from "../domain";
import { MatchFilter, MatchReadRepository } from "../ports";

/** Match lists and single matches for clients */
export class ReadMatches {
  constructor(private matches: MatchReadRepository) {}

  async list(filter: MatchFilter, page: PageRequest): Promise<Page<MatchView>> {
    const pager = new Pager(page);
    const rows = await this.matches.list(filter, pager.after, pager.fetchSize);
    return pager.page(rows, (m) => ({ at: new Date(m.start_time), id: m.id }));
  }

  async byId(id: string): Promise<MatchView | null> {
    return (await this.matches.findByIds([id]))[0] ?? null;
  }

  events(matchId: string): Promise<MatchEventView[]> {
    return this.matches.events(matchId);
  }
}
