import { Setting } from "./Setting";

/** Reads settings. What use cases depend on */
export interface Settings {
  get<T>(setting: Setting<T>): Promise<T>;
}

export interface StoredSetting {
  key: string;
  value: unknown;
  updated_by: string | null;
  updated_at: Date;
}

/** Changes settings. For the admin portal later; nothing else writes */
export interface SettingsAdmin extends Settings {
  set<T>(setting: Setting<T>, value: T, updatedBy?: string): Promise<void>;
  reset(setting: Setting<unknown>): Promise<void>;
  stored(): Promise<StoredSetting[]>;
}
