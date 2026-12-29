import { PrismaClient } from "@/prisma/generated/client";
import { Media } from "../domain";
import { CreateMediaData, DueFile, MediaRepository } from "../ports";

// Thrown inside the transaction to roll it back when a file was taken meanwhile
class AlreadyTaken extends Error {}

type Row = Awaited<ReturnType<PrismaClient["media"]["findUnique"]>> & {};

const toMedia = (row: Row): Media => ({
  id: row.id,
  uploader_id: row.uploader_id,
  kick_id: row.kick_id,
  kind: row.type === "VIDEO" ? "VIDEO" : "IMAGE",
  status: row.status,
  storage_key: row.storage_key,
  url: row.url,
  mime_type: row.mime_type,
  size_bytes: row.size_bytes,
  width: row.width,
  height: row.height,
  duration_ms: row.duration_ms,
  position: row.position,
  created_at: row.created_at,
});

export class PrismaMediaRepository implements MediaRepository {
  constructor(private prisma: PrismaClient) {}

  async create(data: CreateMediaData): Promise<Media> {
    const { kind, ...rest } = data;
    return toMedia(await this.prisma.media.create({ data: { ...rest, type: kind } }));
  }

  async findById(id: string): Promise<Media | null> {
    const row = await this.prisma.media.findUnique({ where: { id } });
    return row && toMedia(row);
  }

  async findManyByIds(ids: string[]): Promise<Media[]> {
    return (await this.prisma.media.findMany({ where: { id: { in: ids } } })).map(toMedia);
  }

  async findByKickIds(kickIds: string[]): Promise<Media[]> {
    if (!kickIds.length) return [];
    const rows = await this.prisma.media.findMany({ where: { kick_id: { in: kickIds }, status: "READY" }, orderBy: { position: "asc" } });
    return rows.map(toMedia);
  }

  async setStatus(id: string, status: "READY" | "FAILED", deleteAfter: Date): Promise<void> {
    await this.prisma.media.update({ where: { id }, data: { status, delete_after: deleteAfter } });
  }

  async attach(kickId: string, ids: string[]): Promise<boolean> {
    return this.prisma.$transaction(async (tx) => {
      for (const [position, id] of ids.entries()) {
        const { count } = await tx.media.updateMany({ where: { id, kick_id: null, status: "READY" }, data: { kick_id: kickId, position, delete_after: null } });
        if (count !== 1) throw new AlreadyTaken();
      }
      return true;
    }).catch((error) => {
      if (error instanceof AlreadyTaken) return false;
      throw error;
    });
  }

  async markById(id: string, deleteAfter: Date | null): Promise<void> {
    await this.prisma.media.updateMany({ where: { id }, data: { delete_after: deleteAfter } });
  }

  async markByUrl(uploaderId: string, url: string, deleteAfter: Date): Promise<void> {
    await this.prisma.media.updateMany({ where: { uploader_id: uploaderId, url, kick_id: null }, data: { delete_after: deleteAfter } });
  }

  async markForKick(kickId: string, deleteAfter: Date): Promise<void> {
    await this.prisma.media.updateMany({ where: { kick_id: kickId }, data: { delete_after: deleteAfter } });
  }

  claimDue(now: Date, holdUntil: Date, take: number): Promise<DueFile[]> {
    // SKIP LOCKED: two servers running at once take different files
    return this.prisma.$queryRaw<DueFile[]>`
      UPDATE media SET delete_after = ${holdUntil}
      WHERE id IN (
        SELECT id FROM media
        WHERE delete_after <= ${now} OR (uploader_id IS NULL AND (delete_after IS NULL OR delete_after <= ${now}))
        ORDER BY delete_after NULLS FIRST
        LIMIT ${take}
        FOR UPDATE SKIP LOCKED
      )
      RETURNING id, storage_key, url, status::text AS status, kick_id`;
  }

  async remove(id: string): Promise<void> {
    await this.prisma.media.deleteMany({ where: { id } });
  }
}
