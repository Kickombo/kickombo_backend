import { AppError, ErrorCode } from "@/errors";
import { Settings } from "@/shared/settings";
import { Media } from "../domain";
import { MediaRepository } from "../ports";
import { MediaSettings } from "./mediaSettings";

/**
 * The kicks module's way in: checks that files can go on one kick (owned,
 * ready, unused; up to N images or one video, never both), then attaches them.
 */
export class AttachMedia {
  constructor(private media: MediaRepository, private settings: Settings) {}

  /** Throws when the set is not allowed on one kick; returns the files in the given order */
  async check(uploaderId: string, ids: string[]): Promise<Media[]> {
    if (!ids.length) return [];
    if (new Set(ids).size !== ids.length) throw new AppError(ErrorCode.MEDIA_SET_NOT_ALLOWED);

    const found = new Map((await this.media.findManyByIds(ids)).map((m) => [m.id, m]));
    const files = ids.map((id) => found.get(id));
    for (const file of files) {
      if (!file || file.uploader_id !== uploaderId) throw new AppError(ErrorCode.MEDIA_NOT_FOUND);
      if (file.status !== "READY") throw new AppError(ErrorCode.MEDIA_NOT_READY);
      if (file.kick_id) throw new AppError(ErrorCode.MEDIA_ALREADY_USED);
    }

    const videos = files.filter((f) => f!.kind === "VIDEO").length;
    const images = files.length - videos;
    const maxImages = await this.settings.get(MediaSettings.imagesPerKick);
    if ((videos && (videos > 1 || images)) || images > maxImages) {
      throw new AppError(ErrorCode.MEDIA_SET_NOT_ALLOWED, { params: { max_images: maxImages } });
    }
    return files as Media[];
  }

  /** Each kick's files, ready to show */
  async forKicks(kickIds: string[]): Promise<Map<string, Media[]>> {
    const byKick = new Map<string, Media[]>();
    for (const file of await this.media.findByKickIds(kickIds)) {
      byKick.set(file.kick_id!, [...(byKick.get(file.kick_id!) ?? []), file]);
    }
    return byKick;
  }

  async attach(kickId: string, ids: string[]): Promise<void> {
    if (ids.length && !(await this.media.attach(kickId, ids))) throw new AppError(ErrorCode.MEDIA_ALREADY_USED);
  }
}
