import { Settings } from "@/shared/settings";
import { ContentParser, HeatLevel, Kick, KickView, emptyReactionCounts } from "../domain";
import { EngagementRepository, KickMedia, KickRepository, People } from "../ports";
import { heatRules } from "./kickSettings";

/**
 * Turns kicks into what clients see, in a few batched reads: authors,
 * media, reaction counts by type and quoted kicks (one level deep).
 * The feeds module asks for its kicks through this too.
 */
export class KickViews {
  constructor(
    private kicks: KickRepository,
    private engagement: EngagementRepository,
    private media: KickMedia,
    private people: People,
    private settings: Settings
  ) {}

  async byIds(ids: string[], viewerId?: string): Promise<KickView[]> {
    const kicks = await this.kicks.findManyByIds(ids);
    const byId = new Map(kicks.map((k) => [k.id, k]));
    const ordered = ids.map((id) => byId.get(id)).filter((k): k is Kick => Boolean(k));
    return this.render(ordered, viewerId);
  }

  async render(kicks: Kick[], viewerId?: string, withQuotes = true): Promise<KickView[]> {
    if (!kicks.length) return [];
    const live = kicks.filter((k) => !k.deleted_at);
    const quotedIds = withQuotes ? [...new Set(kicks.map((k) => k.quoted_kick_id).filter((id): id is string => Boolean(id)))] : [];

    const [authors, media, reactions, viewerState, quoted, rules] = await Promise.all([
      this.people.summaries(live.map((k) => k.author_id)),
      this.media.forKicks(live.map((k) => k.id)),
      this.kicks.reactionCounts(kicks.map((k) => k.id)),
      viewerId ? this.engagement.viewerState(kicks.map((k) => k.id), viewerId) : Promise.resolve(null),
      quotedIds.length ? this.kicks.findManyByIds(quotedIds).then((q) => this.render(q, viewerId, false)) : Promise.resolve([]),
      heatRules(this.settings),
    ]);
    const authorById = new Map(authors.map((a) => [a.id, a]));
    const quotedById = new Map(quoted.map((q) => [q.id, q]));

    return kicks.map((kick) => {
      const deleted = Boolean(kick.deleted_at);
      return {
        id: kick.id,
        type: kick.type,
        deleted,
        author: deleted ? null : authorById.get(kick.author_id) ?? null,
        content: deleted ? null : kick.content,
        hashtags: deleted ? [] : ContentParser.hashtags(kick.content),
        media: deleted ? [] : media.get(kick.id) ?? [],
        match_id: kick.match_id,
        reply_to_id: kick.reply_to_id,
        quoted_kick: kick.quoted_kick_id ? quotedById.get(kick.quoted_kick_id) ?? null : null,
        counts: { replies: kick.reply_count, rekicks: kick.rekick_count, quotes: kick.quote_count, reactions: kick.reaction_count },
        reactions: reactions.get(kick.id) ?? emptyReactionCounts(),
        heat: deleted ? 0 : HeatLevel.of((reactions.get(kick.id) ?? emptyReactionCounts()).HOT_TAKE, kick.reaction_count, rules),
        viewer: viewerState?.get(kick.id) ?? null,
        created_at: kick.created_at.toISOString(),
      };
    });
  }
}
