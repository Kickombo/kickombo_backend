import { AppError, ErrorCode } from "@/errors";
import { EventBus } from "@/shared/events";
import { Settings } from "@/shared/settings";
import { ContentParser, Kick, KickType } from "../domain";
import { KickMedia, KickRepository, MatchLookup, People } from "../ports";
import { KickSettings } from "./kickSettings";
import { Throttle } from "@/shared/ratelimit";

export interface CreateKickInput {
  content?: string | null;
  media_ids?: string[] | null;
  match_id?: string | null;
  reply_to_id?: string | null;
  quoted_kick_id?: string | null;
}

/** Posts a kick, reply or quote: text and/or files, an optional match tag, hashtags and mentions */
export class CreateKick {
  constructor(
    private kicks: KickRepository,
    private media: KickMedia,
    private matches: MatchLookup,
    private people: People,
    private settings: Settings,
    private events: EventBus,
    private throttle: Throttle,
    private now: () => Date = () => new Date()
  ) {}

  /** `type` is set by other features (PREDICTION from predictions, ANALYSIS from analysis), never by the client */
  async execute(authorId: string, input: CreateKickInput, type: KickType = "STANDARD"): Promise<Kick> {
    // Every kick counts: posts, replies, quotes, shared picks and boards (decision S6)
    await this.throttle.check("kick", authorId);
    const content = (input.content ?? "").trim();
    const mediaIds = input.media_ids ?? [];
    const maxLength = await this.settings.get(KickSettings.maxLength);
    // A PREDICTION or ANALYSIS kick carries the pick or the board, so its own text is optional
    if (!content && !mediaIds.length && type === "STANDARD") throw new AppError(ErrorCode.KICK_EMPTY);
    if ([...content].length > maxLength) throw new AppError(ErrorCode.KICK_TOO_LONG, { params: { max: maxLength } });

    const parent = input.reply_to_id ? await this.liveKick(input.reply_to_id) : null;
    const quoted = input.quoted_kick_id ? await this.liveKick(input.quoted_kick_id) : null;
    if (input.match_id && !(await this.matches.exists(input.match_id))) throw new AppError(ErrorCode.MATCH_NOT_FOUND);
    await this.media.check(authorId, mediaIds);

    const kick = await this.kicks.create({
      author_id: authorId,
      type,
      content,
      match_id: input.match_id ?? null,
      reply_to_id: parent?.id ?? null,
      quoted_kick_id: quoted?.id ?? null,
      hashtags: ContentParser.hashtags(content),
    });

    try {
      await this.media.attach(kick.id, mediaIds);
    } catch (error) {
      // A file was taken by another kick in the meantime: don't leave a kick without its media
      await this.kicks.softDelete(kick.id, this.now());
      throw error;
    }

    await this.announce(kick, parent, quoted, content);
    return kick;
  }

  private async liveKick(id: string): Promise<Kick> {
    const kick = await this.kicks.findById(id);
    if (!kick || kick.deleted_at) throw new AppError(ErrorCode.KICK_NOT_FOUND);
    return kick;
  }

  private async announce(kick: Kick, parent: Kick | null, quoted: Kick | null, content: string): Promise<void> {
    const base = { kick_id: kick.id, author_id: kick.author_id };
    await this.events.publish("kicks.KickPosted", { ...base, match_id: kick.match_id });
    if (parent) await this.events.publish("kicks.KickReplied", { ...base, parent_kick_id: parent.id, parent_author_id: parent.author_id });
    if (quoted) await this.events.publish("kicks.KickQuoted", { ...base, quoted_kick_id: quoted.id, quoted_author_id: quoted.author_id });

    const max = await this.settings.get(KickSettings.maxMentions);
    const ids = await this.people.idsByUsernames(ContentParser.mentions(content).slice(0, max));
    for (const userId of ids.values()) {
      if (userId !== kick.author_id) await this.events.publish("kicks.UserMentioned", { ...base, mentioned_user_id: userId });
    }
  }
}
