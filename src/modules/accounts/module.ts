import { PrismaClient } from "@/prisma/generated/client";
import { messages } from "@/messages";
import { EventBus } from "@/shared/events";
import { Mailer } from "@/shared/mail";
import { GraphQLModule } from "@/shared/graphql";
import { Settings } from "@/shared/settings";
import {
  AccountDirectory,
  Authenticate,
  Authenticated,
  CodeMail,
  DeleteAccount,
  EditProfile,
  ListSessions,
  LogIn,
  OneTimeCodes,
  ReadProfile,
  RefreshSession,
  ReadOwnAccount,
  RegisterAccount,
  RequestPasswordReset,
  ResetPassword,
  SendEmailVerification,
  SessionIssuer,
  SignOutSession,
  SuspendAccounts,
  VerifyEmail,
} from "./application";
import {
  BcryptPasswordHasher,
  CryptoCodeGenerator,
  CryptoRefreshTokenFactory,
  JwtAccessTokenSigner,
  PrismaAccountRepository,
  PrismaCodeRepository,
  PrismaProfileRepository,
  PrismaSessionRepository,
  SystemClock,
} from "./infrastructure";
import { AccountController, AuthController, AuthGuard, EmailController, PasswordController, accountDocs, accountRoutes, authDocs, authRoutes } from "./http";
import { RestApi } from "@/shared/apidocs";
import { AccountEraser, Clock, ProfileImages, ProfileVisibility, TeamCatalog } from "./ports";
import { accountResolvers, accountTypeDefs } from "./graphql";
import { Throttle } from "@/shared/ratelimit";

export interface AccountsDependencies {
  prisma: PrismaClient;
  events: EventBus;
  mailer: Mailer;
  eraser: AccountEraser;
  /** Profiles: provided by social, media and matches (read at call time, so wiring order doesn't matter) */
  profiles: { visibility: ProfileVisibility; images: ProfileImages; teams: TeamCatalog };
  accessTokenSecret: string;
  passwordHashCost?: number;
  settings: Settings;
  throttle: Throttle;
  clock?: Clock;
}

/** What the rest of the app gets from the accounts module */
export interface AccountsModule {
  /** Mount at /api/auth */
  authApi: RestApi;
  /** Mount at /api/users (the signed-in user's own account) */
  accountApi: RestApi;
  /** Express middleware for routes that need a signed-in user */
  requireAuth: AuthGuard["required"];
  /** The account behind an "Authorization: Bearer <token>" value (HTTP or WebSocket), or null */
  authenticateBearer(header: unknown): Promise<Authenticated | null>;
  /** Shared GraphQL types (UserSummary) */
  graphql: GraphQLModule;
  /** People lookups for other modules */
  directory: Pick<AccountDirectory, "summaries" | "idsByUsernames">;
  /** For the media clean-up: which addresses are a current avatar or banner */
  profileImagesInUse(urls: string[]): Promise<Set<string>>;
  /** For moderation: suspend or lift; each answers false when there's no such account */
  suspensions: { suspend(userId: string): Promise<boolean>; lift(userId: string): Promise<boolean> };
}

/** Composition root: the only place that knows which adapter backs which port */
export const createAccountsModule = (deps: AccountsDependencies): AccountsModule => {
  const clock = deps.clock ?? new SystemClock();
  const accounts = new PrismaAccountRepository(deps.prisma);
  const sessions = new PrismaSessionRepository(deps.prisma);
  const hasher = new BcryptPasswordHasher(deps.passwordHashCost);
  const signer = new JwtAccessTokenSigner(deps.accessTokenSecret);
  const refreshTokens = new CryptoRefreshTokenFactory();
  const issuer = new SessionIssuer(sessions, signer, refreshTokens, clock, deps.settings);
  const authenticate = new Authenticate(signer, accounts, sessions, clock);
  const guard = new AuthGuard(authenticate);
  const codes = new OneTimeCodes(new PrismaCodeRepository(deps.prisma), new CryptoCodeGenerator(), hasher, clock, deps.settings);
  const codeMail = new CodeMail(deps.mailer);
  const sendEmailVerification = new SendEmailVerification(accounts, codes, codeMail);

  // A new account gets one verification email, however many processes run; a failure is logged and never blocks sign-up
  deps.events.handleOnce("accounts.AccountRegistered", "accounts.send_email_verification", async ({ payload }) => {
    await sendEmailVerification.execute(payload.user_id, messages.resolveLocale(payload.locale));
  });

  const auth = new AuthController({
    register: new RegisterAccount(accounts, hasher, issuer, deps.events),
    // A real bcrypt hash of a random string: unknown emails cost the same as wrong passwords
    logIn: new LogIn(accounts, hasher, issuer, "$2b$12$7zt9TGGsh.20chhqoyduSOqR5tti241c4Pm66UrnxXbxZWV3HhXim"),
    refresh: new RefreshSession(sessions, refreshTokens, issuer, clock),
    signOut: new SignOutSession(sessions, clock),
    listSessions: new ListSessions(sessions, clock),
  });

  const email = new EmailController(sendEmailVerification, new VerifyEmail(accounts, codes, deps.events));
  const password = new PasswordController(
    new RequestPasswordReset(accounts, codes, codeMail),
    new ResetPassword(accounts, sessions, codes, hasher, clock, deps.events)
  );

  return {
    authApi: { router: authRoutes({ auth, email, password }, guard, deps.throttle), docs: authDocs },
    accountApi: {
      router: accountRoutes(new AccountController(new DeleteAccount(accounts, hasher, deps.eraser, deps.events), new ReadOwnAccount(accounts)), guard),
      docs: accountDocs,
    },
    requireAuth: guard.required,
    authenticateBearer: (header) => authenticate.fromBearer(header),
    directory: new AccountDirectory(accounts),
    suspensions: new SuspendAccounts(accounts, sessions, clock, deps.events),
    profileImagesInUse: (urls) => new PrismaProfileRepository(deps.prisma).imagesInUse(urls),
    graphql: {
      typeDefs: accountTypeDefs,
      resolvers: accountResolvers(
        new ReadProfile(new PrismaProfileRepository(deps.prisma), deps.profiles.visibility),
        new EditProfile(new PrismaProfileRepository(deps.prisma), deps.profiles.images, deps.profiles.teams, deps.settings, deps.events),
        deps.profiles.teams
      ),
    },
  };
};
