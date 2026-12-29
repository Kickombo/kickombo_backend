// Public contract of the kicks module: import only from here (docs/rules/0003).
import "./events";

export { createKicksModule } from "./module";
export type { KicksDependencies, KicksModule } from "./module";
export type { KickView, ReactionType } from "./domain";
export { KICK_SETTINGS } from "./application";
export type { CreateKickInput } from "./application";
