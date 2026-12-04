// Public contract of the media module: import only from here (docs/rules/0003).
export { createMediaModule } from "./module";
export type { MediaDependencies, MediaModule, MediaStorageConfig } from "./module";
export type { Media, MediaKind } from "./domain";
export { MEDIA_SETTINGS } from "./application";
