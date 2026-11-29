import { intSetting, stringListSetting } from "@/shared/settings";

const MB = 1024 * 1024;

/** Upload limits an admin can change without a deploy (decisions K3, K9) */
export const MediaSettings = {
  imageMaxBytes: intSetting("media.image.max_bytes", 10 * MB, "Largest image upload, in bytes", { min: 1, max: 100 * MB }),
  imageTypes: stringListSetting("media.image.mime_types", ["image/jpeg", "image/png", "image/webp", "image/gif"], "Image formats allowed"),
  imagesPerKick: intSetting("media.image.max_per_kick", 4, "Most images on one kick", { min: 1, max: 10 }),
  videoMaxBytes: intSetting("media.video.max_bytes", 30 * MB, "Largest video upload, in bytes", { min: 1, max: 2048 * MB }),
  videoTypes: stringListSetting("media.video.mime_types", ["video/mp4", "video/quicktime", "video/webm"], "Video formats allowed"),
  videoMaxDurationMs: intSetting("media.video.max_duration_ms", 140_000, "Longest video, in milliseconds (as reported by the app)", { min: 1000, max: 3_600_000 }),
  uploadUrlTtlSeconds: intSetting("media.upload.url_ttl_seconds", 900, "How long an upload link works, in seconds", { min: 60, max: 86_400 }),
};

export const MEDIA_SETTINGS = Object.values(MediaSettings);
