import { Logger } from "pino";
import { PrismaClient, Prisma } from "@/prisma/generated/client";
import { t } from "@/messages";
import { Setting } from "./Setting";
import { SettingsAdmin, StoredSetting } from "./Settings";

/**
 * Settings from the `settings` table, over the code defaults. Rows are cached
 * briefly, so a change made in the admin portal applies within `cacheMs`
 * everywhere (and at once in this process).
 */
export class PrismaSettings implements SettingsAdmin {
  private cache: { rows: Map<string, unknown>; at: number } | null = null;

  constructor(
    private prisma: PrismaClient,
    private log: Pick<Logger, "warn">,
    private cacheMs = 30_000,
    private now: () => number = Date.now
  ) {}

  async get<T>(setting: Setting<T>): Promise<T> {
    const rows = await this.rows();
    if (!rows.has(setting.key)) return setting.default;

    const parsed = setting.parse(rows.get(setting.key));
    if (parsed === undefined) {
      this.log.warn({ key: setting.key }, t("log.SETTING_INVALID", { key: setting.key }));
      return setting.default;
    }
    return parsed;
  }

  async set<T>(setting: Setting<T>, value: T, updatedBy?: string): Promise<void> {
    if (setting.parse(value) === undefined) throw new Error(t("log.SETTING_INVALID", { key: setting.key }));
    const data = { value: value as Prisma.InputJsonValue, updated_by: updatedBy ?? null };
    await this.prisma.setting.upsert({ where: { key: setting.key }, create: { key: setting.key, ...data }, update: data });
    this.cache = null;
  }

  async reset(setting: Setting<unknown>): Promise<void> {
    await this.prisma.setting.deleteMany({ where: { key: setting.key } });
    this.cache = null;
  }

  async stored(): Promise<StoredSetting[]> {
    return this.prisma.setting.findMany({ orderBy: { key: "asc" } });
  }

  private async rows(): Promise<Map<string, unknown>> {
    if (this.cache && this.now() - this.cache.at < this.cacheMs) return this.cache.rows;
    const rows = await this.prisma.setting.findMany({ select: { key: true, value: true } });
    this.cache = { rows: new Map(rows.map((row) => [row.key, row.value])), at: this.now() };
    return this.cache.rows;
  }
}
