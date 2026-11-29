import { AppError, ErrorCode } from "@/errors";
import { Page, PageRequest, Pager } from "@/shared/pagination";
import { Settings } from "@/shared/settings";
import { Kick, KickView } from "../domain";
import { KickRepository } from "../ports";
import { KickSettings } from "./kickSettings";
import { KickViews } from "./KickViews";

export interface Thread {
  kick: KickView;
  /** The kicks above it, oldest first, so the conversation reads top to bottom */
  ancestors: KickView[];
  replies: Page<KickView>;
}

/** A kick with the conversation around it */
export class GetThread {
  constructor(private kicks: KickRepository, private views: KickViews, private settings: Settings) {}

  async execute(kickId: string, page: PageRequest = {}, viewerId?: string): Promise<Thread> {
    const kick = await this.kicks.findById(kickId);
    if (!kick) throw new AppError(ErrorCode.KICK_NOT_FOUND);

    const pager = new Pager(page);
    const [ancestors, replies] = await Promise.all([
      this.ancestors(kick),
      this.kicks.replies(kick.id, pager.after, pager.fetchSize),
    ]);
    const [kickView, ...rest] = await this.views.render([kick, ...ancestors, ...replies], viewerId);
    const ancestorViews = rest.slice(0, ancestors.length).reverse();
    const replyViews = rest.slice(ancestors.length);

    return {
      kick: kickView,
      ancestors: ancestorViews,
      replies: pager.page(replyViews, (v) => ({ at: new Date(v.created_at), id: v.id })),
    };
  }

  private async ancestors(kick: Kick): Promise<Kick[]> {
    const max = await this.settings.get(KickSettings.threadAncestors);
    const chain: Kick[] = [];
    let parentId = kick.reply_to_id;
    while (parentId && chain.length < max) {
      const parent = await this.kicks.findById(parentId);
      if (!parent) break;
      chain.push(parent);
      parentId = parent.reply_to_id;
    }
    return chain;
  }
}
