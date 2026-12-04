import { intSetting, Settings, stringListSetting } from "@/shared/settings";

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
  // Clean-up (plan 0011, C1, C2). An age applies to files marked after it changes
  unfinishedHours: intSetting("media.cleanup.unfinished_hours", 24, "Hours before an upload that was never finished is removed", { min: 1, max: 720 }),
  unusedDays: intSetting("media.cleanup.unused_days", 7, "Days before a file that was never used (or a replaced avatar or banner) is removed", { min: 1, max: 365 }),
  deletedKickDays: intSetting("media.cleanup.deleted_kick_days", 30, "Days a deleted kick's files are kept before removal", { min: 0, max: 3650 }),
  cleanupEveryMinutes: intSetting("media.cleanup.every_minutes", 60, "How often the clean-up runs, in minutes", { min: 1, max: 1440 }),
  cleanupBatch: intSetting("media.cleanup.batch", 200, "Most files one clean-up run removes", { min: 1, max: 5000 }),
};

const DAY_MS = 86_400_000;
export const later = {
  unfinished: async (settings: Settings, now: Date) => new Date(now.getTime() + (await settings.get(MediaSettings.unfinishedHours)) * 3_600_000),
  unused: async (settings: Settings, now: Date) => new Date(now.getTime() + (await settings.get(MediaSettings.unusedDays)) * DAY_MS),
  deletedKick: async (settings: Settings, now: Date) => new Date(now.getTime() + (await settings.get(MediaSettings.deletedKickDays)) * DAY_MS),
};

export const MEDIA_SETTINGS = Object.values(MediaSettings);
