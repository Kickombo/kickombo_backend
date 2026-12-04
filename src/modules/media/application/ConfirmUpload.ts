import { AppError, ErrorCode } from "@/errors";
import { Media } from "../domain";
import { MediaRepository, MediaStorage } from "../ports";

/**
 * Called after the app has sent the bytes: checks the file really arrived
 * with the declared size, then marks it ready to attach to a kick.
 */
export class ConfirmUpload {
  constructor(private media: MediaRepository, private storage: MediaStorage) {}

  async execute(uploaderId: string, mediaId: string): Promise<Media> {
    const media = await this.media.findById(mediaId);
    if (!media || media.uploader_id !== uploaderId) throw new AppError(ErrorCode.MEDIA_NOT_FOUND);
    if (media.status === "READY") return media;
    if (media.status === "FAILED") throw new AppError(ErrorCode.MEDIA_UPLOAD_MISMATCH);

    const stored = await this.storage.stat(media.storage_key);
    if (!stored) throw new AppError(ErrorCode.MEDIA_UPLOAD_MISSING);
    if (stored.size_bytes !== media.size_bytes) {
      await this.media.setStatus(media.id, "FAILED");
      await this.storage.remove(media.storage_key);
      throw new AppError(ErrorCode.MEDIA_UPLOAD_MISMATCH);
    }

    await this.media.setStatus(media.id, "READY");
    return { ...media, status: "READY" };
  }
}
