// Plain types only, so the domain can move with the module
export type MediaKind = "IMAGE" | "VIDEO";
export type MediaStatus = "PENDING" | "READY" | "FAILED";

/** An uploaded file, before or after it is attached to a kick */
export interface Media {
  id: string;
  // Empty once the account is deleted; the clean-up job then removes the file (plan 0011)
  uploader_id: string | null;
  kick_id: string | null;
  kind: MediaKind;
  status: MediaStatus;
  storage_key: string;
  url: string;
  mime_type: string;
  size_bytes: number;
  width: number | null;
  height: number | null;
  duration_ms: number | null;
  position: number;
  created_at: Date;
}

/** What the app says about a file before uploading it */
export interface UploadRequest {
  kind: MediaKind;
  mime_type: string;
  size_bytes: number;
  width?: number;
  height?: number;
  duration_ms?: number;
}

/** Where and how the app sends the file's bytes */
export interface UploadTarget {
  url: string;
  method: "PUT";
  headers: Record<string, string>;
  expires_at: Date;
}
