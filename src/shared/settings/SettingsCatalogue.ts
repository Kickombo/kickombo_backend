import { t } from "@/messages";
import { Setting } from "./Setting";

/** Every setting the modules declare, so an admin screen can list them with defaults and descriptions */
export class SettingsCatalogue {
  private settings = new Map<string, Setting<unknown>>();

  register(settings: Setting<unknown>[]): void {
    for (const setting of settings) {
      if (this.settings.has(setting.key)) throw new Error(t("log.SETTING_DUPLICATE", { key: setting.key }));
      this.settings.set(setting.key, setting);
    }
  }

  all(): Setting<unknown>[] {
    return [...this.settings.values()].sort((a, b) => a.key.localeCompare(b.key));
  }

  find(key: string): Setting<unknown> | undefined {
    return this.settings.get(key);
  }
}
