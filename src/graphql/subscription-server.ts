import { Server } from "http";
import { GraphQLSchema } from "graphql";
import { WebSocketServer } from "ws";
import { useServer } from "graphql-ws/use/ws";
import { AuthUser } from "@/interfaces";
import { createContext } from "@/prisma/context";
import { TokenService } from "@/services/token";
import { log } from "@/services/logger";

interface ConnectionExtra {
  user?: AuthUser;
}

/**
 * GraphQL subscriptions over WebSocket (graphql-ws protocol), on the same
 * HTTP server and path as the GraphQL HTTP endpoint.
 *
 * Every connection must authenticate: the client sends
 * { authorization: "Bearer <access token>" } as connection params.
 * A missing or invalid token closes the socket with 4403 Forbidden.
 */
export class SubscriptionServer {
  constructor(private tokenService: TokenService = new TokenService()) {}

  /**
   * @returns a dispose function that closes every open subscription
   */
  attach(httpServer: Server, schema: GraphQLSchema, path: string): () => Promise<void> {
    const wsServer = new WebSocketServer({ server: httpServer, path });

    const serverCleanup = useServer(
      {
        schema,
        onConnect: async (ctx) => {
          const user = await this.authenticate(ctx.connectionParams);
          if (!user) return false;
          (ctx.extra as ConnectionExtra).user = user;
          return true;
        },
        context: (ctx) => createContext((ctx.extra as ConnectionExtra).user),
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
      log.info(`Subscription connection refused: ${error.message}`);
      return null;
    }
  }
}
