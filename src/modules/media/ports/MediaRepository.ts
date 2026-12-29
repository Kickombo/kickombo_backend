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
  /** An upload not finished by then is removed (plan 0011) */
  delete_after: Date;
}

/** A file the clean-up may remove now */
export interface DueFile {
  id: string;
  storage_key: string;
  url: string;
  status: string;
  kick_id: string | null;
}

/** Reads and writes the media table */
export interface MediaRepository {
  create(data: CreateMediaData): Promise<Media>;
  findById(id: string): Promise<Media | null>;
  findManyByIds(ids: string[]): Promise<Media[]>;
  /** Ready files on these kicks, in their order */
  findByKickIds(kickIds: string[]): Promise<Media[]>;
  /** READY or FAILED, with when it may be removed */
  setStatus(id: string, status: "READY" | "FAILED", deleteAfter: Date): Promise<void>;
  /** Attaches in the given order; false if any was taken meanwhile */
  attach(kickId: string, ids: string[]): Promise<boolean>;
  /** Marks when a file may be removed; null keeps it (in use) */
  markById(id: string, deleteAfter: Date | null): Promise<void>;
  /** The uploader's file at this address (a replaced avatar or banner) */
  markByUrl(uploaderId: string, url: string, deleteAfter: Date): Promise<void>;
  markForKick(kickId: string, deleteAfter: Date): Promise<void>;
  /**
   * Claims up to `take` files due for removal (or whose account is gone), holding each for
   * `holdUntil` so another server skips it and a failed removal is retried after that
   */
  claimDue(now: Date, holdUntil: Date, take: number): Promise<DueFile[]>;
  remove(id: string): Promise<void>;
}
