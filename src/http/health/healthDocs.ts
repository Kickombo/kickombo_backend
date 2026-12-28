import { ApiDocPart, RestDoc } from "@/shared/apidocs";

const { object, ok, fails, open } = RestDoc;

/** Docs for HealthRoute, mounted at /api/health */
export const healthDocs: ApiDocPart = {
  tag: { name: "Health", description: "Whether the API is up; used by the host's health checks" },
  paths: {
    "/": {
      get: {
        summary: "Check the API and its database",
        description: "No sign-in. 200 when the database answers, 503 when it doesn't.",
        security: open,
        responses: { ...ok("HEALTH_OK", object({ database: { type: "string", enum: ["up"] } })), ...fails(503) },
      },
    },
  },
};
