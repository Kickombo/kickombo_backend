import { Settings } from "@/shared/settings";
import { Media, UploadRequest, UploadTarget } from "../domain";
import { MediaRepository, MediaStorage } from "../ports";
import { MediaSettings, later } from "./mediaSettings";
import { newStorageKey } from "./StorageKeys";
import { UploadPolicy } from "./UploadPolicy";

export interface UploadTicket {
  media: Media;
  upload: UploadTarget;
}

/** Registers a planned upload and returns where the app should send the bytes */
export class RequestUpload {
  constructor(
    private media: MediaRepository,
    private storage: MediaStorage,
    private policy: UploadPolicy,
    private settings: Settings,
    private now: () => Date = () => new Date()
  ) {}

  async execute(uploaderId: string, request: UploadRequest): Promise<UploadTicket> {
    await this.policy.check(request);
    const key = newStorageKey(uploaderId, request.mime_type);
    const ttlSeconds = await this.settings.get(MediaSettings.uploadUrlTtlSeconds);

    const media = await this.media.create({
      uploader_id: uploaderId,
      kind: request.kind,
      storage_key: key,
      url: this.storage.publicUrl(key),
      mime_type: request.mime_type,
      size_bytes: request.size_bytes,
      delete_after: await later.unfinished(this.settings, this.now()),
      width: request.width ?? null,
      height: request.height ?? null,
      duration_ms: request.duration_ms ?? null,
    });
    const expiresAt = new Date(this.now().getTime() + ttlSeconds * 1000);
    return { media, upload: await this.storage.uploadTarget(key, request.mime_type, request.size_bytes, expiresAt) };
  }
}
