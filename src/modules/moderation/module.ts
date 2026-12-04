import { RequestHandler, Router } from "express";
import { PrismaClient } from "@/prisma/generated/client";
import { EventBus } from "@/shared/events";
import { Settings } from "@/shared/settings";
import { FileReport, ReviewReports } from "./application";
import { ReportController, ReviewController, reportRoutes, reviewRoutes } from "./http";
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
  reportRouter: Router;
  /** Mount at /api/admin/moderation */
  reviewRouter: Router;
}

export const createModerationModule = (deps: ModerationDependencies): ModerationModule => {
  const reports = new PrismaReportRepository(deps.prisma);
  return {
    reportRouter: reportRoutes(new ReportController(new FileReport(reports, deps.kicks, deps.people, deps.settings, deps.events, deps.throttle)), deps.signedIn),
    reviewRouter: reviewRoutes(new ReviewController(new ReviewReports(reports, deps.enforcement, deps.events)), deps.reviewerGuards),
  };
};
