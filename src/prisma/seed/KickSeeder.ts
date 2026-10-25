import { MediaStatus, MediaType } from "@/prisma/generated/client";
import { BaseSeeder } from "./BaseSeeder";
import { hashtagLinks } from "./hashtags";
import { t } from "@/messages";
import { log } from "@/services/logger";

/**
 * Kick seeder class: standard kicks, media, live-thread kicks, replies and quotes
 */
export class KickSeeder extends BaseSeeder {
  async seed(): Promise<void> {
    log.info(t("log.SEED_KICKS"));

    const liveMatch = await this.lookup.matchId("seed:match:ARS-CHE");

    await this.createKick("false-nine", "terracetalk", {
      content: "Unpopular opinion: the false nine is back, and teams without one will struggle against a back three this season.",
      tags: ["tactics", "HotTake"],
    });

    await this.createKick("press-clip", "kunleonthewing", {
      content: "Every press trigger from the first half, tagged. Watch the 23' one, the winger curves his run to cut the pass to the full-back.",
      tags: ["ARSCHE"],
      match_id: liveMatch,
      media: [{ type: MediaType.VIDEO, mime_type: "video/mp4", size_bytes: 48_000_000, width: 1280, height: 720, duration_ms: 161_000 }],
    });

    await this.createKick("back-five", "tacticslab", {
      content: "Chelsea switch to a back five. Watch Arsenal overload the right now that the wing-back has to hold his line.",
      tags: ["ARSCHE"],
      match_id: liveMatch,
    });

    await this.createKick("first-kick", "newfan", {
      content: "First kick! Matchday at the stadium.",
      media: [{ type: MediaType.IMAGE, mime_type: "image/jpeg", size_bytes: 2_400_000, width: 1600, height: 1200 }],
    });

    await this.createKick("reply-back-five", "kunleonthewing", {
      content: "And the press on the halfway line won the ball three times in five minutes. Clip above.",
      match_id: liveMatch,
      reply_to_id: this.lookup.kickId("back-five"),
    });

    await this.createKick("quote-false-nine", "adapredicts", {
      content: "Strong take, but Enyimba's back three says otherwise.",
      quoted_kick_id: this.lookup.kickId("false-nine"),
    });
  }

  private async createKick(
    key: string,
    username: string,
    kick: {
      content: string;
      tags?: string[];
      match_id?: string;
      reply_to_id?: string;
      quoted_kick_id?: string;
      media?: { type: MediaType; mime_type: string; size_bytes: number; width: number; height: number; duration_ms?: number }[];
    }
  ) {
    const authorId = await this.lookup.userId(username);
    const created = await this.prisma.kick.create({
      data: {
        author_id: authorId,
        content: kick.content,
        match_id: kick.match_id,
        reply_to_id: kick.reply_to_id,
        quoted_kick_id: kick.quoted_kick_id,
        hashtags: hashtagLinks(kick.tags ?? []),
        media: {
          create: (kick.media ?? []).map((media, position) => ({
            ...media,
            position,
            uploader_id: authorId,
            status: MediaStatus.READY,
            storage_key: `seed/${key}/${position}`,
            url: `https://example.com/seed/${key}/${position}`,
          })),
        },
      },
    });
    this.lookup.rememberKick(key, created.id);
    return created;
  }
}
