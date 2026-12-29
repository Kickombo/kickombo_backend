import { ApiDocPart, RestDoc } from "@/shared/apidocs";
import { accountSchemas } from "./accountSchemas";

const { body, ok, fails, signedIn, open, ref } = RestDoc;
const text = { type: "string" } as const;

/** Docs for authRoutes, mounted at /api/auth */
export const authDocs: ApiDocPart = {
  tag: { name: "Auth", description: "Sign up, sign in, tokens, devices, email and password" },
  schemas: accountSchemas,
  paths: {
    "/register": {
      post: {
        summary: "Create an account and sign in",
        description:
          "Emails a verification code and reports how that went in `delivery` (see CodeDelivery). Sign-up succeeds even if the email fails: the reply is then `USER_REGISTERED_EMAIL_NOT_SENT` (still 201). On local and staging servers `delivery.code` holds the code. Rate limited per address.",
        security: open,
        requestBody: body(
          {
            email: { type: "string", format: "email" },
            username: { type: "string", pattern: "^[a-z0-9_]{3,30}$" },
            password: { type: "string", minLength: 8 },
            display_name: { type: "string", maxLength: 50, description: "Defaults to the username" },
          },
          ["display_name"]
        ),
        responses: { ...ok("USER_REGISTERED", ref("Registered"), 201), ...fails(400, 409, 422, 429) },
      },
    },
    "/login": {
      post: {
        summary: "Sign in with email and password",
        description: "Rate limited per address.",
        security: open,
        requestBody: body({ email: { type: "string", format: "email" }, password: text }),
        responses: { ...ok("USER_LOGGED_IN", ref("SignedIn")), ...fails(401, 403, 422, 429) },
      },
    },
    "/refresh": {
      post: {
        summary: "Swap a refresh token for new tokens",
        description: "Each refresh token works once; reusing an old one signs that device out.",
        security: open,
        requestBody: body({ refresh_token: text }),
        responses: { ...ok("TOKENS_REFRESHED", ref("AuthTokens")), ...fails(401, 422) },
      },
    },
    "/logout": {
      post: {
        summary: "Sign out this device",
        security: signedIn,
        responses: { ...ok("LOGGED_OUT"), ...fails(401) },
      },
    },
    "/sessions": {
      get: {
        summary: "List my signed-in devices",
        description: "Newest first; `current` marks this device.",
        security: signedIn,
        responses: { ...ok("SESSIONS_RETRIEVED", { type: "array", items: ref("Session") }), ...fails(401) },
      },
    },
    "/sessions/{id}": {
      delete: {
        summary: "Sign out one of my devices",
        security: signedIn,
        parameters: [RestDoc.pathId("id", "Session id from GET /api/auth/sessions")],
        responses: { ...ok("SESSION_REVOKED"), ...fails(401, 404) },
      },
    },
    "/email/resend": {
      post: {
        summary: "Send a new email verification code",
        description:
          "Reports how the email went in `delivery`. Replies `EMAIL_ALREADY_VERIFIED` (200, no data) when there is nothing to verify. When the email fails: on local and staging `EMAIL_NOT_SENT_CODE_INCLUDED` (200, the code in `delivery.code`); in production `EMAIL_NOT_SENT` (503, `details.delivery` says why).",
        security: signedIn,
        responses: { ...ok("VERIFICATION_SENT", ref("DeliveryReply")), ...fails(401, 429, 503) },
      },
    },
    "/email/verify": {
      post: {
        summary: "Confirm my email with the emailed code",
        security: signedIn,
        requestBody: body({ code: text }),
        responses: { ...ok("EMAIL_VERIFIED"), ...fails(400, 401, 422) },
      },
    },
    "/password/forgot": {
      post: {
        summary: "Email a password reset code",
        description:
          "In production: the same reply (no data) whether or not the email has an account, or `EMAIL_NOT_SENT` (503, `details.delivery` says why) when the email failed. On local and staging, an existing account also gets `delivery` with the code, and `EMAIL_NOT_SENT_CODE_INCLUDED` when the email failed. Rate limited per address.",
        security: open,
        requestBody: body({ email: { type: "string", format: "email" } }),
        responses: { ...ok("PASSWORD_RESET_REQUESTED", ref("DeliveryReply")), ...fails(422, 429, 503) },
      },
    },
    "/password/reset": {
      post: {
        summary: "Set a new password with the emailed code",
        description: "Signs out every device.",
        security: open,
        requestBody: body({ email: { type: "string", format: "email" }, code: text, password: { type: "string", minLength: 8 } }),
        responses: { ...ok("PASSWORD_RESET"), ...fails(400, 422) },
      },
    },
  },
};
