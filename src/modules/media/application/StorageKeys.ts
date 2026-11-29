import { randomUUID } from "crypto";

const EXTENSIONS: Record<string, string> = {
  "image/jpeg": "jpg",
  "image/png": "png",
  "image/webp": "webp",
  "image/gif": "gif",
  "video/mp4": "mp4",
  "video/quicktime": "mov",
  "video/webm": "webm",
};

/** Unguessable object keys, grouped by uploader */
export const newStorageKey = (uploaderId: string, mimeType: string): string =>
  `media/${uploaderId}/${randomUUID()}.${EXTENSIONS[mimeType] ?? "bin"}`;
