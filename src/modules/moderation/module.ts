import { RequestHandler } from "express";
import { PrismaClient } from "@/prisma/generated/client";
import { EventBus } from "@/shared/events";
import { Settings } from "@/shared/settings";
import { FileReport, ReviewReports } from "./application";
import { ReportController, ReviewController, reportDocs, reportRoutes, reviewDocs, reviewRoutes } from "./http";
import { RestApi } from "@/shared/apidocs";
import { PrismaReportRepository } from "./infrastructure";
import { Enforcement, KickAuthors, People } from "./ports";
import { Throttle } from "@/shared/ratelimit";

export interface ModerationDependencies {
  prisma: PrismaClient;
  settings: Settings;
  events: EventBus;
  kicks: KickAuthors;
  people: People;
  enforcement: Enforcement;
  signedIn: RequestHandler;
  reviewerGuards: RequestHandler[];
  throttle: Throttle;
}

/** What the rest of the app gets from the moderation module: its two routers */
export interface ModerationModule {
  /** Mount at /api/reports */
  reportApi: RestApi;
  /** Mount at /api/admin/moderation */
  reviewApi: RestApi;
}

export const createModerationModule = (deps: ModerationDependencies): ModerationModule => {
  const reports = new PrismaReportRepository(deps.prisma);
  return {
    reportApi: {
      router: reportRoutes(new ReportController(new FileReport(reports, deps.kicks, deps.people, deps.settings, deps.events, deps.throttle)), deps.signedIn),
      docs: reportDocs,
    },
    reviewApi: { router: reviewRoutes(new ReviewController(new ReviewReports(reports, deps.enforcement, deps.events)), deps.reviewerGuards), docs: reviewDocs },
  };
};
