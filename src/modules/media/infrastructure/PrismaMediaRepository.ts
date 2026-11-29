import { PrismaClient } from "@/prisma/generated/client";
import { Media } from "../domain";
import { CreateMediaData, MediaRepository } from "../ports";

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

  async setStatus(id: string, status: "READY" | "FAILED"): Promise<void> {
    await this.prisma.media.update({ where: { id }, data: { status } });
  }

  async attach(kickId: string, ids: string[]): Promise<boolean> {
    return this.prisma.$transaction(async (tx) => {
      for (const [position, id] of ids.entries()) {
        const { count } = await tx.media.updateMany({ where: { id, kick_id: null, status: "READY" }, data: { kick_id: kickId, position } });
        if (count !== 1) throw new AlreadyTaken();
      }
      return true;
    }).catch((error) => {
      if (error instanceof AlreadyTaken) return false;
      throw error;
    });
  }
}
