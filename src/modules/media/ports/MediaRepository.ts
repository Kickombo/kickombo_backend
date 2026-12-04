import { Media, MediaKind } from "../domain";

export interface CreateMediaData {
  uploader_id: string;
  kind: MediaKind;
  storage_key: string;
  url: string;
  mime_type: string;
  size_bytes: number;
  width: number | null;
  height: number | null;
  duration_ms: number | null;
}

/** Reads and writes the media table */
export interface MediaRepository {
  create(data: CreateMediaData): Promise<Media>;
  findById(id: string): Promise<Media | null>;
  findManyByIds(ids: string[]): Promise<Media[]>;
  /** Ready files on these kicks, in their order */
  findByKickIds(kickIds: string[]): Promise<Media[]>;
  setStatus(id: string, status: "READY" | "FAILED"): Promise<void>;
  /** Attaches in the given order; false if any was taken meanwhile */
  attach(kickId: string, ids: string[]): Promise<boolean>;
}
