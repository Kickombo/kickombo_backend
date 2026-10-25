import { IncomingMessage, Server } from "http";
import { GraphQLSchema } from "graphql";
import { WebSocketServer } from "ws";
import { useServer } from "graphql-ws/use/ws";
import { AuthUser } from "@/interfaces";
import { DEFAULT_LOCALE, Locale, messages, t } from "@/messages";
import { createContext } from "@/prisma/context";
import { TokenService } from "@/services/token";
import { log } from "@/services/logger";
import { GraphQLErrorFormatter } from "./GraphQLErrorFormatter";

interface ConnectionExtra {
  request: IncomingMessage;
  user?: AuthUser;
  locale?: Locale;
}

/**
 * GraphQL subscriptions over WebSocket (graphql-ws protocol), on the same
 * HTTP server and path as the GraphQL HTTP endpoint.
 *
 * Every connection must authenticate: the client sends
 * { authorization: "Bearer <access token>" } as connection params.
 * A missing or invalid token closes the socket with 4403 Forbidden.
 * Error messages use the locale from the upgrade request's Accept-Language.
 */
export class SubscriptionServer {
  constructor(
    private tokenService: TokenService = new TokenService(),
    private errorFormatter: GraphQLErrorFormatter = new GraphQLErrorFormatter()
  ) {}

  /**
   * @returns a dispose function that closes every open subscription
   */
  attach(httpServer: Server, schema: GraphQLSchema, path: string): () => Promise<void> {
    const wsServer = new WebSocketServer({ server: httpServer, path });

    const serverCleanup = useServer(
      {
        schema,
        onConnect: async (ctx) => {
          const extra = ctx.extra as ConnectionExtra;
          const user = await this.authenticate(ctx.connectionParams);
          if (!user) return false;
          extra.user = user;
          extra.locale = messages.resolveLocale(extra.request.headers["accept-language"]);
          return true;
        },
        context: (ctx) => {
          const extra = ctx.extra as ConnectionExtra;
          return createContext(extra.user, extra.locale);
        },
        onNext: (ctx, _id, _payload, _args, result) => {
          if (!result.errors) return;
          const locale = (ctx.extra as ConnectionExtra).locale;
          return { ...result, errors: result.errors.map((error) => this.errorFormatter.format(error, locale ?? DEFAULT_LOCALE)) };
        },
      },
      wsServer
    );

    return async () => {
      await serverCleanup.dispose();
    };
  }

  private async authenticate(params?: Record<string, unknown>): Promise<AuthUser | null> {
    const header = typeof params?.authorization === "string" ? params.authorization : "";
    if (!header.startsWith("Bearer ")) return null;

    try {
      return await this.tokenService.verifyAccessToken(header.slice("Bearer ".length));
    } catch (error: any) {
      log.info(t("log.SUBSCRIPTION_REFUSED", { reason: error.message }));
      return null;
    }
  }
}
