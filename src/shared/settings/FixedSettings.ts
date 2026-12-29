import { Setting } from "./Setting";
import { Settings } from "./Settings";

/** Defaults plus fixed overrides; for tests and scripts */
export class FixedSettings implements Settings {
  constructor(private overrides: Record<string, unknown> = {}) {}

  async get<T>(setting: Setting<T>): Promise<T> {
    return setting.key in this.overrides ? (this.overrides[setting.key] as T) : setting.default;
  }
}
