import { Router } from "express";
import { PrismaClient } from "@/prisma/generated/client";
import { EventBus } from "@/shared/events";
import {
  AccountsConfig,
  Authenticate,
  Authenticated,
  DEFAULT_ACCOUNTS_CONFIG,
  ListSessions,
  LogIn,
  RefreshSession,
  RegisterAccount,
  SessionIssuer,
  SignOutSession,
} from "./application";
import {
  BcryptPasswordHasher,
  CryptoRefreshTokenFactory,
  JwtAccessTokenSigner,
  PrismaAccountRepository,
  PrismaSessionRepository,
  SystemClock,
} from "./infrastructure";
import { AuthController, AuthGuard, authRoutes } from "./http";
import { Clock } from "./ports";

export interface AccountsDependencies {
  prisma: PrismaClient;
  events: EventBus;
  accessTokenSecret: string;
  config?: Partial<AccountsConfig>;
  clock?: Clock;
}

/** What the rest of the app gets from the accounts module */
export interface AccountsModule {
  /** Mount at /api/auth */
  authRouter: Router;
  /** Express middleware for routes that need a signed-in user */
  requireAuth: AuthGuard["required"];
  /** The account behind an "Authorization: Bearer <token>" value (HTTP or WebSocket), or null */
  authenticateBearer(header: unknown): Promise<Authenticated | null>;
}

/** Composition root: the only place that knows which adapter backs which port */
export const createAccountsModule = (deps: AccountsDependencies): AccountsModule => {
  const config = { ...DEFAULT_ACCOUNTS_CONFIG, ...deps.config };
  const clock = deps.clock ?? new SystemClock();
  const accounts = new PrismaAccountRepository(deps.prisma);
  const sessions = new PrismaSessionRepository(deps.prisma);
  const hasher = new BcryptPasswordHasher();
  const signer = new JwtAccessTokenSigner(deps.accessTokenSecret);
  const refreshTokens = new CryptoRefreshTokenFactory();
  const issuer = new SessionIssuer(sessions, signer, refreshTokens, clock, config);
  const authenticate = new Authenticate(signer, accounts, sessions, clock);
  const guard = new AuthGuard(authenticate);

  const controller = new AuthController({
    register: new RegisterAccount(accounts, hasher, issuer, deps.events),
    // A real bcrypt hash of a random string: unknown emails cost the same as wrong passwords
    logIn: new LogIn(accounts, hasher, issuer, "$2b$12$7zt9TGGsh.20chhqoyduSOqR5tti241c4Pm66UrnxXbxZWV3HhXim"),
    refresh: new RefreshSession(sessions, refreshTokens, issuer, clock),
    signOut: new SignOutSession(sessions, clock),
    listSessions: new ListSessions(sessions, clock),
  });

  return {
    authRouter: authRoutes(controller, guard),
    requireAuth: guard.required,
    authenticateBearer: (header) => authenticate.fromBearer(header),
  };
};
