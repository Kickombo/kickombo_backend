import { OpenAPIV3 } from "openapi-types";
import { RestDoc } from "@/shared/apidocs";

const { id, time, maybeTime, count, object } = RestDoc;

/** Shapes the accounts REST docs share: the signed-in account, tokens and devices */
export const accountSchemas: Record<string, OpenAPIV3.SchemaObject> = {
  Account: object({
    id,
    email: { type: "string", format: "email" },
    username: { type: "string", pattern: "^[a-z0-9_]{3,30}$" },
    display_name: { type: "string", maxLength: 50 },
    role: { type: "string", enum: ["ADMIN", "MODERATOR", "USER"] },
    tier: { type: "string", enum: ["REGULAR", "PREMIUM"] },
    premium_until: maybeTime,
    verification: { type: "string", enum: ["ANALYST", "JOURNALIST", "SCOUT", "CLUB", "PLAYER"], nullable: true },
    email_verified: { type: "boolean" },
    credibility_score: { type: "number" },
    prediction_points: count,
    suspended_at: maybeTime,
    created_at: time,
    updated_at: time,
    is_premium: { type: "boolean", description: "PREMIUM tier and not expired" },
    is_verified: { type: "boolean", description: "Has a verification badge" },
  }),
  AuthTokens: object({
    access_token: { type: "string", description: "Send as `Authorization: Bearer <token>`" },
    access_token_expires_at: time,
    refresh_token: { type: "string", description: "Swap at /api/auth/refresh; each one works once" },
    refresh_token_expires_at: time,
  }),
  SignedIn: { allOf: [object({ user: RestDoc.ref("Account") }), RestDoc.ref("AuthTokens")] },
  Session: object({
    id,
    user_id: id,
    user_agent: { type: "string", nullable: true },
    expires_at: time,
    revoked_at: maybeTime,
    last_used_at: maybeTime,
    created_at: time,
    current: { type: "boolean", description: "The device making this request" },
  }),
};
