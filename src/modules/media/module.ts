import { RequestHandler, Router } from "express";
import { Logger } from "pino";
import { PrismaClient } from "@/prisma/generated/client";
import { EventBus } from "@/shared/events";
import { Settings } from "@/shared/settings";
import {
  AttachMedia,
  CleanUpMedia,
  CleanUpScheduler,
  ConfirmUpload,
  MediaLifecycle,
  ProfileImages,
  RequestUpload,
  UploadPolicy,
} from "./application";
import { AdminCleanUpController, MediaController, adminMediaDocs, adminMediaRoutes, localFileRoutes, mediaDocs, mediaRoutes } from "./http";
import { RestApi } from "@/shared/apidocs";
import { LocalDiskStorage, PrismaMediaRepository, S3Settings, S3Storage } from "./infrastructure";
import { ProfileImageUse } from "./ports";

export type MediaStorageConfig =
  | { kind: "local"; baseDir: string; apiBaseUrl: string; signingSecret: string }
  | ({ kind: "s3" } & S3Settings);

export interface MediaDependencies {
  prisma: PrismaClient;
  settings: Settings;
  storage: MediaStorageConfig;
  requireAuth: RequestHandler;
  events: EventBus;
  log: Pick<Logger, "info" | "error">;
  /** Current avatars and banners (accounts), read at call time */
  profileImageUse: ProfileImageUse;
  adminGuards: RequestHandler[];
}

/** What the rest of the app gets from the media module */
export interface MediaModule {
  /** Mount at /api/media */
  api: RestApi;
  /** Mount at /media-files (local storage only) */
  fileRouter: Router | null;
  /** For the kicks module: check and attach a kick's files */
  attachments: Pick<AttachMedia, "check" | "attach" | "forKicks">;
  /** For profiles: the address of an uploaded avatar or banner */
  profileImages: Pick<ProfileImages, "imageUrl">;
  /** Mount at /api/admin/media */
  adminApi: RestApi;
  /** Removes files nothing uses, on a timer (plan 0011); start it in one place per process */
  cleanUpScheduler: CleanUpScheduler;
}

export const createMediaModule = (deps: MediaDependencies): MediaModule => {
  const repository = new PrismaMediaRepository(deps.prisma);
  const local = deps.storage.kind === "local"
    ? new LocalDiskStorage(deps.storage.baseDir, deps.storage.apiBaseUrl, deps.storage.signingSecret)
    : undefined;
  const storage = local ?? new S3Storage(deps.storage as S3Settings);

  const controller = new MediaController(
    new RequestUpload(repository, storage, new UploadPolicy(deps.settings), deps.settings),
    new ConfirmUpload(repository, storage, deps.settings)
  );
  new MediaLifecycle(repository, deps.settings).listen(deps.events);
  const cleanUp = new CleanUpMedia(repository, storage, deps.profileImageUse, deps.settings);
  const attachments = new AttachMedia(repository, deps.settings);

  return {
    api: { router: mediaRoutes(controller, deps.requireAuth, local), docs: mediaDocs(Boolean(local)) },
    fileRouter: deps.storage.kind === "local" ? localFileRoutes(deps.storage.baseDir) : null,
    profileImages: new ProfileImages(repository),
    adminApi: { router: adminMediaRoutes(new AdminCleanUpController(cleanUp), deps.adminGuards), docs: adminMediaDocs },
    cleanUpScheduler: new CleanUpScheduler(cleanUp, deps.settings, deps.log),
    attachments: {
      check: (u, ids) => attachments.check(u, ids),
      attach: (k, ids) => attachments.attach(k, ids),
      forKicks: (ids) => attachments.forKicks(ids),
    },
  };
};
