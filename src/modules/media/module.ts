import { RequestHandler, Router } from "express";
import { PrismaClient } from "@/prisma/generated/client";
import { Settings } from "@/shared/settings";
import { AttachMedia, ConfirmUpload, ProfileImages, RequestUpload, UploadPolicy } from "./application";
import { LocalDiskStorage, PrismaMediaRepository, S3Settings, S3Storage } from "./infrastructure";
import { MediaController, localFileRoutes, mediaRoutes } from "./http";

export type MediaStorageConfig =
  | { kind: "local"; baseDir: string; apiBaseUrl: string; signingSecret: string }
  | ({ kind: "s3" } & S3Settings);

export interface MediaDependencies {
  prisma: PrismaClient;
  settings: Settings;
  storage: MediaStorageConfig;
  requireAuth: RequestHandler;
}

/** What the rest of the app gets from the media module */
export interface MediaModule {
  /** Mount at /api/media */
  apiRouter: Router;
  /** Mount at /media-files (local storage only) */
  fileRouter: Router | null;
  /** For the kicks module: check and attach a kick's files */
  attachments: Pick<AttachMedia, "check" | "attach" | "forKicks">;
  /** For profiles: the address of an uploaded avatar or banner */
  profileImages: Pick<ProfileImages, "imageUrl">;
}

export const createMediaModule = (deps: MediaDependencies): MediaModule => {
  const repository = new PrismaMediaRepository(deps.prisma);
  const local = deps.storage.kind === "local"
    ? new LocalDiskStorage(deps.storage.baseDir, deps.storage.apiBaseUrl, deps.storage.signingSecret)
    : undefined;
  const storage = local ?? new S3Storage(deps.storage as S3Settings);

  const controller = new MediaController(
    new RequestUpload(repository, storage, new UploadPolicy(deps.settings), deps.settings),
    new ConfirmUpload(repository, storage)
  );
  const attachments = new AttachMedia(repository, deps.settings);

  return {
    apiRouter: mediaRoutes(controller, deps.requireAuth, local),
    fileRouter: deps.storage.kind === "local" ? localFileRoutes(deps.storage.baseDir) : null,
    profileImages: new ProfileImages(repository),
    attachments: {
      check: (u, ids) => attachments.check(u, ids),
      attach: (k, ids) => attachments.attach(k, ids),
      forKicks: (ids) => attachments.forKicks(ids),
    },
  };
};
