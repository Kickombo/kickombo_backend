import { AppError, ErrorCode } from "@/errors";
import { MediaRepository } from "../ports";

/** An uploaded photo used as an avatar or banner: yours, finished uploading, an image, not on a kick */
export class ProfileImages {
  constructor(private media: MediaRepository) {}

  async imageUrl(userId: string, mediaId: string): Promise<string> {
    const file = await this.media.findById(mediaId);
    if (!file || file.uploader_id !== userId) throw new AppError(ErrorCode.MEDIA_NOT_FOUND);
    if (file.status !== "READY") throw new AppError(ErrorCode.MEDIA_NOT_READY);
    if (file.kind !== "IMAGE" || file.kick_id) throw new AppError(ErrorCode.MEDIA_SET_NOT_ALLOWED, { params: { max_images: 1 } });
    // In use now: the clean-up leaves it alone
    await this.media.markById(file.id, null);
    return file.url;
  }
}
