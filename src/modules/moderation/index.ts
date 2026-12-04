// Public contract of the moderation module: import only from here (docs/rules/0003).
import "./events";

export { createModerationModule } from "./module";
export type { ModerationDependencies, ModerationModule } from "./module";
export { MODERATION_SETTINGS } from "./application";
