import { AppError, ErrorCode } from "@/errors";
import { Settings } from "@/shared/settings";
import { MediaKind, UploadRequest } from "../domain";
import { MediaSettings } from "./mediaSettings";

const MB = 1024 * 1024;

/** Checks a planned upload against the current limits */
export class UploadPolicy {
  constructor(private settings: Settings) {}

  async check(request: UploadRequest): Promise<void> {
    const limits = await this.limits(request.kind);
    if (!limits.types.includes(request.mime_type)) {
      throw new AppError(ErrorCode.MEDIA_TYPE_NOT_ALLOWED, { params: { types: limits.types.join(", ") } });
    }
    if (request.size_bytes < 1 || request.size_bytes > limits.maxBytes) {
      throw new AppError(ErrorCode.MEDIA_TOO_LARGE, { params: { max_mb: Math.floor(limits.maxBytes / MB) } });
    }
    if (request.kind === "VIDEO") {
      const maxMs = await this.settings.get(MediaSettings.videoMaxDurationMs);
      if (!request.duration_ms || request.duration_ms > maxMs) {
        throw new AppError(ErrorCode.MEDIA_TOO_LONG, { params: { max_seconds: Math.floor(maxMs / 1000) } });
      }
    }
  }

  async maxBytes(kind: MediaKind): Promise<number> {
    return (await this.limits(kind)).maxBytes;
  }

  private async limits(kind: MediaKind): Promise<{ types: string[]; maxBytes: number }> {
    return kind === "IMAGE"
      ? { types: await this.settings.get(MediaSettings.imageTypes), maxBytes: await this.settings.get(MediaSettings.imageMaxBytes) }
      : { types: await this.settings.get(MediaSettings.videoTypes), maxBytes: await this.settings.get(MediaSettings.videoMaxBytes) };
  }
}
