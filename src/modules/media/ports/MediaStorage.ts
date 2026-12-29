import { UploadTarget } from "../domain";

export interface StoredObject {
  size_bytes: number;
}

/** Where file bytes live (local disk, Cloudflare R2, S3...). The app uploads straight to it */
export interface MediaStorage {
  uploadTarget(key: string, mimeType: string, sizeBytes: number, expiresAt: Date): Promise<UploadTarget>;
  /** The object's facts, or null if nothing was uploaded */
  stat(key: string): Promise<StoredObject | null>;
  publicUrl(key: string): string;
  remove(key: string): Promise<void>;
}
