import cors from "cors";
import express from "express";
import { AppEnv, ENVIRONMENT_RULES, env } from "./config";
import { matchProviderFromEnv, teamProviderFromEnv } from "@/config/matchProvider";
import { createServer } from "node:http";
import prisma from "@/prisma/client";
import { log } from "@/services/logger";
import { EventBusFactory } from "@/shared/events";
import { RealtimeHub } from "@/shared/realtime";
import { MailHealth, Mailer, MailerFactory } from "@/shared/mail";
import { PrismaSettings, Settings, SettingsCatalogue } from "@/shared/settings";
import { ACCOUNT_SETTINGS, PROFILE_SETTINGS, createAccountsModule } from "@/modules/accounts";
import { PrismaAccountEraser } from "@/services/erasure";
import { MEDIA_SETTINGS, MediaStorageConfig, createMediaModule } from "@/modules/media";
import { KICK_SETTINGS, createKicksModule } from "@/modules/kicks";
import { PrismaMatchLookup } from "@/services/matches";
import { createSocialModule } from "@/modules/social";
import { createFeedsModule } from "@/modules/feeds";
import { PREDICTION_SETTINGS, createPredictionsModule } from "@/modules/predictions";
import { ANALYSIS_SETTINGS, createAnalysisModule } from "@/modules/analysis";
import { createNotificationsModule } from "@/modules/notifications";
import { MODERATION_SETTINGS, createModerationModule } from "@/modules/moderation";
import { VIEW_SETTINGS, createViewsModule } from "@/modules/views";
import { MATCH_SETTINGS, MatchProviderConfig, TeamProviderConfig, createMatchesModule } from "@/modules/matches";
import { admin, moderator } from "@/middlewares";
import { buildSchema } from "@/graphql/schema";
import { SubscriptionServer } from "@/graphql/subscription-server";
import { ApolloServer } from "@apollo/server";
import { ApiDocs, ApiDocsPage } from "@/shared/apidocs";
import { t } from "@/messages";
import { createContext } from "@/prisma/context";
import { errorHandler, notFound } from "@/middlewares";
import { ApiResponse, currentLocale, localeMiddleware } from "@/http";
import { HealthRoute, healthDocs } from "@/http/health";
import { GraphQLErrorFormatter } from "@/graphql/GraphQLErrorFormatter";
import { expressMiddleware } from '@as-integrations/express5';
import { ApolloServerPluginDrainHttpServer } from '@apollo/server/plugin/drainHttpServer'
import { ApolloServerPluginLandingPageLocalDefault, ApolloServerPluginLandingPageProductionDefault } from "@apollo/server/plugin/landingPage/default";
import { PostgresCounterStore, RATE_LIMIT_SETTINGS, SettingsThrottle, Throttle } from "@/shared/ratelimit";

const GRAPHQL_PATH = "/api/graphql";

const port = env.PORT || 5500;

export interface ServerOverrides {
  mailer?: Mailer; // tests capture email instead of sending it
  appEnv?: AppEnv; // tests try each environment's rules
  settings?: Settings; // tests pin settings
  mediaStorage?: MediaStorageConfig; // tests use a temporary folder
  matchProvider?: MatchProviderConfig; // tests use a fake provider
  teamProvider?: TeamProviderConfig;
  throttle?: Throttle; // tests that aren't about limits switch them off
}

// Development keeps files on disk; hosting uses an S3-compatible store (R2)
const mediaStorageFromEnv = (): MediaStorageConfig =>
  env.MEDIA_STORAGE === "s3"
    ? {
        kind: "s3",
        bucket: env.S3_BUCKET,
        region: env.S3_REGION,
        endpoint: env.S3_ENDPOINT || undefined,
        accessKeyId: env.S3_ACCESS_KEY_ID,
        secretAccessKey: env.S3_SECRET_ACCESS_KEY,
        publicBaseUrl: env.MEDIA_PUBLIC_URL,
      }
    : { kind: "local", baseDir: env.MEDIA_LOCAL_DIR, apiBaseUrl: env.PUBLIC_API_URL, signingSecret: env.JWT_ACCESS_TOKEN_SECRET };

// 1
const startServer = async (overrides: ServerOverrides = {}) => {
  // 2
  const app = express();
  // Behind a proxy, req.ip is the visitor's address only if we trust that many hops (rate limits per address)
  if (env.TRUST_PROXY) app.set("trust proxy", env.TRUST_PROXY);

  app.use(localeMiddleware);
  app.use(express.json());
  app.use(express.urlencoded({ extended: true }));
  app.use(cors({ origin: "*" }));
  app.use(function (req, res, next) {
    res.header("Access-Control-Allow-Origin", "*");
    res.header(
      "Access-Control-Allow-Headers",
      "Origin, X-Requested-With, Content-Type, Accept"
    );
    next();
  });

  app.get("/", (req, res) => {
    ApiResponse.ok(req, res, "info.API_WELCOME");
  });

  // Composition root: modules get their dependencies here and nowhere else
  const eventBus = await EventBusFactory.create(env.EVENT_BUS, env.DATABASE_URL ?? "", log);
  const events = eventBus.bus;
  const hub = new RealtimeHub();
  const mailer = overrides.mailer ?? MailerFactory.create(env, log);
  if (!overrides.mailer) void MailHealth.report(mailer, env, log);
  const settings = overrides.settings ?? new PrismaSettings(prisma, log);
  // Every module's settings, for the admin portal to list
  const catalogue = new SettingsCatalogue();
  catalogue.register(ACCOUNT_SETTINGS);
  catalogue.register(PROFILE_SETTINGS);
  catalogue.register(MEDIA_SETTINGS);
  catalogue.register(KICK_SETTINGS);
  catalogue.register(MATCH_SETTINGS);
  catalogue.register(PREDICTION_SETTINGS);
  catalogue.register(ANALYSIS_SETTINGS);
  catalogue.register(MODERATION_SETTINGS);
  catalogue.register(RATE_LIMIT_SETTINGS);
  catalogue.register(VIEW_SETTINGS);
  const throttle = overrides.throttle ?? new SettingsThrottle(new PostgresCounterStore(prisma), settings);
  const accounts = createAccountsModule({
    throttle,
    prisma,
    events,
    mailer,
    delivery: { revealCodes: ENVIRONMENT_RULES[overrides.appEnv ?? env.APP_ENV].revealCodes, driver: env.MAIL_DRIVER },
    log,
    settings,
    eraser: new PrismaAccountEraser(prisma),
    // Read when called: social, media and matches are created further down
    profiles: {
      visibility: { hidden: (viewerId, userId) => social.visibility.hidden(viewerId, userId) },
      images: { imageUrl: (userId, mediaId) => media.profileImages.imageUrl(userId, mediaId) },
      teams: { byIds: (ids) => matches.teams.byIds(ids) },
    },
    accessTokenSecret: env.JWT_ACCESS_TOKEN_SECRET,
    passwordHashCost: env.BCRYPT_COST,
  });
  const userFromBearer = async (header: unknown) => (await accounts.authenticateBearer(header))?.account;

  const media = createMediaModule({
    prisma,
    settings,
    storage: overrides.mediaStorage ?? mediaStorageFromEnv(),
    requireAuth: accounts.requireAuth,
    events,
    log,
    profileImageUse: { inUse: (urls) => accounts.profileImagesInUse(urls) },
    adminGuards: [accounts.requireAuth, admin],
  });
  // With several processes (WEB_CONCURRENCY), background jobs run in the first one only
  const leadsJobs = (process.env.KICKOMBO_WORKER ?? "1") === "1";
  if (env.MEDIA_CLEANUP_IN_PROCESS && leadsJobs) media.cleanUpScheduler.start();

  const kicks = createKicksModule({
    throttle,
    prisma,
    events,
    settings,
    media: media.attachments,
    people: accounts.directory,
    matches: new PrismaMatchLookup(prisma),
    hub,
  });

  const social = createSocialModule({ prisma, events, people: accounts.directory, throttle });
  const feeds = createFeedsModule({ prisma, kicks, people: accounts.directory });
  const matches = createMatchesModule({
    prisma,
    settings,
    events,
    hub,
    log,
    provider: overrides.matchProvider ?? matchProviderFromEnv(),
    teamProvider: overrides.teamProvider ?? teamProviderFromEnv(),
    adminGuards: [accounts.requireAuth, admin],
  });
  if (env.MATCH_SYNC_IN_PROCESS && leadsJobs) {
    matches.scheduler.start();
    matches.teamScheduler?.start();
  }
  const predictions = createPredictionsModule({ prisma, settings, events, matches: matches.clocks, kicks, people: accounts.directory });
  const analysis = createAnalysisModule({ prisma, settings, kicks, teams: matches.teams, sports: matches.sports });
  const notifications = createNotificationsModule({
    prisma,
    events,
    hub,
    silence: social.silence,
    people: accounts.directory,
    kicks,
    matches: matches.clocks,
  });
  const views = createViewsModule({ prisma, settings, throttle });
  const moderation = createModerationModule({
    throttle,
    prisma,
    settings,
    events,
    kicks,
    people: accounts.directory,
    enforcement: {
      removeKick: (authorId, kickId) => kicks.remove(authorId, kickId),
      suspend: (userId) => accounts.suspensions.suspend(userId),
      lift: (userId) => accounts.suspensions.lift(userId),
    },
    signedIn: accounts.requireAuth,
    reviewerGuards: [accounts.requireAuth, moderator],
  });

  // Each module adds its GraphQL types here
  const schema = buildSchema([accounts.graphql, kicks.graphql, social.graphql, feeds.graphql, matches.graphql, predictions.graphql, analysis.graphql, notifications.graphql, views.graphql]);


  // Each REST router is mounted with its docs, so /api/docs lists exactly what is served
  const docs = new ApiDocs({ title: t("info.API_DOCS_TITLE"), version: "1.0.0", description: t("info.API_DOCS_DESCRIPTION") });
  docs.mount(app, "/api/health", { router: HealthRoute.router({ ping: async () => void (await prisma.$queryRaw`SELECT 1`) }), docs: healthDocs });
  docs.mount(app, "/api/auth", accounts.authApi);
  docs.mount(app, "/api/users", accounts.accountApi);
  docs.mount(app, "/api/media", media.api);
  docs.mount(app, "/api/reports", moderation.reportApi);
  docs.mount(app, "/api/admin/media", media.adminApi);
  docs.mount(app, "/api/admin/matches", matches.adminApi);
  docs.mount(app, "/api/admin/moderation", moderation.reviewApi);
  if (media.fileRouter) app.use("/media-files", media.fileRouter); // static files, not an API
  if (env.API_DOCS) ApiDocsPage.serve(app, docs);

  const httpServer = createServer(app);
  // 3
  const disposeSubscriptions = new SubscriptionServer(userFromBearer).attach(httpServer, schema, GRAPHQL_PATH);

  const errorFormatter = new GraphQLErrorFormatter();
  const apolloServer = new ApolloServer({
    schema,
    // The explorer and schema browsing follow API_DOCS (off in production by default)
    introspection: env.API_DOCS,
    formatError: (formatted, error) => errorFormatter.formatAny(formatted, error, currentLocale()),
    plugins: [
      ApolloServerPluginDrainHttpServer({ httpServer }),
      env.API_DOCS ? ApolloServerPluginLandingPageLocalDefault({ embed: true }) : ApolloServerPluginLandingPageProductionDefault(),
      // Close open subscriptions when the server shuts down
      {
        async serverWillStart() {
          return {
            async drainServer() {
              await disposeSubscriptions();
            },
          };
        },
      },
    ],
  });

  // 4
  await apolloServer.start();

  // 5
  app.use(
    GRAPHQL_PATH,
    expressMiddleware(apolloServer, {
      // Optional auth: a valid bearer token makes `me` and user-scoped fields work
      context: async ({ req }) => createContext(await userFromBearer(req.headers.authorization), req.locale),
    })
  );
  // 6
  app.use(notFound);
  app.use(errorHandler);

  return {
    app,
    settings,
    catalogue,
    events,
    eventBus,
    matches,
    predictions,
    apolloServer,
    apiDocs: docs,
    httpServer,
    port,
  };
};

export default startServer;
