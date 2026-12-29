import { RequestHandler } from "express";
import { Logger } from "pino";
import { PrismaClient } from "@/prisma/generated/client";
import { EventBus } from "@/shared/events";
import { GraphQLModule } from "@/shared/graphql";
import { RealtimeHub } from "@/shared/realtime";
import { Settings } from "@/shared/settings";
import { LiveRelay, ReadMatches, SyncMatches, SyncScheduler, SyncTeams, TeamSyncScheduler } from "./application";
import { matchResolvers, matchTypeDefs } from "./graphql";
import { AdminSyncController, adminMatchDocs, adminRoutes } from "./http";
import { RestApi } from "@/shared/apidocs";
import { MatchView, TeamView } from "./domain";
import {
  MatchProviderConfig, PrismaMatchReadRepository, PrismaMatchSyncRepository, PrismaTeamSyncRepository, TeamProviderConfig,
  createMatchProvider, createTeamProvider,
} from "./infrastructure";

export interface MatchesDependencies {
  prisma: PrismaClient;
  settings: Settings;
  events: EventBus;
  /** Live updates for subscriptions in this process; the worker has none */
  hub?: RealtimeHub;
  log: Pick<Logger, "info" | "error">;
  provider: MatchProviderConfig;
  teamProvider: TeamProviderConfig;
  /** Middleware for the admin trigger: signed in, then admin */
  adminGuards: RequestHandler[];
}

/** What the rest of the app gets from the matches module */
export interface MatchesModule {
  graphql: GraphQLModule;
  /** Mount at /api/admin/matches */
  adminApi: RestApi;
  /** Runs the sync on a timer; the worker starts it, or the API in development */
  scheduler: SyncScheduler;
  sync: SyncMatches;
  /** Refreshes club details; null when TEAM_PROVIDER is none. Started with `scheduler` */
  teamScheduler: TeamSyncScheduler | null;
  teamSync: SyncTeams | null;
  /** When a match kicks off and its status, for predictions */
  clocks: {
    clock(matchId: string): Promise<{ id: string; status: string; start_time: Date } | null>;
    byIds(ids: string[]): Promise<MatchView[]>;
  };
  /** Club details, for favourite clubs */
  teams: { byIds(ids: string[]): Promise<TeamView[]> };
  sports: { idBySlug(slug: string): Promise<string | null> };
}

export const createMatchesModule = (deps: MatchesDependencies): MatchesModule => {
  const reads = new PrismaMatchReadRepository(deps.prisma);
  const read = new ReadMatches(reads);
  const hub = deps.hub ?? new RealtimeHub();
  if (deps.hub) new LiveRelay(reads, hub).listen(deps.events);
  const sync = new SyncMatches(createMatchProvider(deps.provider), new PrismaMatchSyncRepository(deps.prisma), deps.settings, deps.events);
  const teamProvider = createTeamProvider(deps.teamProvider);
  const teamSync = teamProvider && new SyncTeams(teamProvider, new PrismaTeamSyncRepository(deps.prisma), deps.settings);

  return {
    graphql: { typeDefs: matchTypeDefs, resolvers: matchResolvers(read, hub) },
    adminApi: { router: adminRoutes(new AdminSyncController(sync), deps.adminGuards), docs: adminMatchDocs },
    scheduler: new SyncScheduler(sync, deps.settings, deps.log),
    sync,
    teamScheduler: teamSync && new TeamSyncScheduler(teamSync, deps.log),
    teamSync,
    teams: { byIds: (ids) => read.teams(ids) },
    sports: { idBySlug: (slug) => read.sportId(slug) },
    clocks: { clock: (matchId) => reads.clock(matchId), byIds: (ids) => reads.findByIds(ids) },
  };
};
