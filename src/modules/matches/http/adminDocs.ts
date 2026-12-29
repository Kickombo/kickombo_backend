import { ApiDocPart, RestDoc } from "@/shared/apidocs";

const { count, object, ok, fails, signedIn } = RestDoc;
const report = object({ fetched: count, changed: count, new_events: count });

/** Docs for adminRoutes, mounted at /api/admin/matches */
export const adminMatchDocs: ApiDocPart = {
  tag: { name: "Admin", description: "Admin and moderator tools" },
  paths: {
    "/sync": {
      post: {
        summary: "Sync matches from the provider now",
        description: "Admins only. Runs one fixtures sync and one live sync.",
        security: signedIn,
        responses: { ...ok("MATCH_SYNC_DONE", object({ fixtures: report, live: report })), ...fails(401, 403) },
      },
    },
  },
};
