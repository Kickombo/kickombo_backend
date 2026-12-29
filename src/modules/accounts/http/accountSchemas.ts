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
  CodeDelivery: object(
    {
      sent: { type: "boolean", description: "Whether the email went out" },
      driver: { type: "string", enum: ["log", "smtp", "brevo"], description: "How email goes out on this server (MAIL_DRIVER); log means nothing is really sent" },
      reason: {
        type: "string",
        enum: ["UNREACHABLE", "SIGN_IN_REJECTED", "FAILED"],
        description: "Only when not sent. UNREACHABLE: the mail server never answered; SIGN_IN_REJECTED: it refused our sign-in; FAILED: anything else",
      },
      code: { type: "string", description: "The code itself, on local and staging servers only (APP_ENV); never in production" },
    },
    ["sent", "driver"]
  ),
  Registered: { allOf: [RestDoc.ref("SignedIn"), object({ delivery: RestDoc.ref("CodeDelivery") })] },
  DeliveryReply: object({ delivery: RestDoc.ref("CodeDelivery") }),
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
