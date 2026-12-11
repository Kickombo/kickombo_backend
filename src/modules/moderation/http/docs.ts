import { OpenAPIV3 } from "openapi-types";
import { ApiDocPart, RestDoc } from "@/shared/apidocs";
import { REPORT_REASONS } from "../domain";

const { id, time, maybeTime, count, object, body, ok, fails, signedIn, ref, pathId } = RestDoc;
const reason: OpenAPIV3.SchemaObject = { type: "string", enum: [...REPORT_REASONS] };
const status: OpenAPIV3.SchemaObject = { type: "string", enum: ["OPEN", "ACTIONED", "DISMISSED"] };
const closed = object({ closed: { ...count, description: "Open reports closed: every open report on the same kick or person" } });

/** Docs for reportRoutes, mounted at /api/reports */
export const reportDocs: ApiDocPart = {
  tag: { name: "Reports", description: "Report a kick or a person" },
  paths: {
    "/": {
      post: {
        summary: "Report a kick or a person",
        description: "Send exactly one of `kick_id` or `user_id`.",
        security: signedIn,
        requestBody: body(
          { kick_id: id, user_id: id, reason, details: { type: "string" } },
          ["kick_id", "user_id", "details"]
        ),
        responses: { ...ok("REPORT_RECEIVED", object({ report: object({ id, status }) }), 201), ...fails(400, 401, 404, 422, 429) },
      },
    },
  },
};

/** Docs for reviewRoutes, mounted at /api/admin/moderation */
export const reviewDocs: ApiDocPart = {
  tag: { name: "Admin", description: "Admin and moderator tools" },
  schemas: {
    Report: object({
      id,
      reporter_id: id,
      kick_id: { ...id, nullable: true },
      reported_user_id: { ...id, nullable: true },
      reason,
      details: { type: "string", nullable: true },
      status,
      reviewed_by_id: { ...id, nullable: true },
      resolved_at: maybeTime,
      created_at: time,
    }),
  },
  paths: {
    "/reports": {
      get: {
        summary: "List reports",
        description: "Moderators and admins. Oldest first, a page at a time.",
        security: signedIn,
        parameters: [
          { name: "status", in: "query", schema: { ...status, default: "OPEN" } },
          { name: "first", in: "query", description: "Page size", schema: { type: "integer", minimum: 1 } },
          { name: "after", in: "query", description: "`next_cursor` from the previous page", schema: { type: "string" } },
        ],
        responses: {
          ...ok("REPORTS_RETRIEVED", object({ items: { type: "array", items: ref("Report") }, next_cursor: { type: "string", nullable: true } })),
          ...fails(401, 403, 422),
        },
      },
    },
    "/reports/{id}/action": {
      post: {
        summary: "Act on a report",
        description: "Moderators and admins. Removes the kick, or suspends the person.",
        security: signedIn,
        parameters: [pathId("id", "Report id")],
        responses: { ...ok("REPORT_ACTIONED", closed), ...fails(401, 403, 404, 409) },
      },
    },
    "/reports/{id}/dismiss": {
      post: {
        summary: "Dismiss a report",
        description: "Moderators and admins.",
        security: signedIn,
        parameters: [pathId("id", "Report id")],
        responses: { ...ok("REPORT_DISMISSED", closed), ...fails(401, 403, 404, 409) },
      },
    },
    "/users/{id}/suspension": {
      delete: {
        summary: "Lift a suspension",
        description: "Moderators and admins.",
        security: signedIn,
        parameters: [pathId("id", "User id")],
        responses: { ...ok("SUSPENSION_LIFTED"), ...fails(401, 403, 404) },
      },
    },
  },
};
