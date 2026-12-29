import { OpenAPIV3 } from "openapi-types";
import { ApiDocPart, RestDoc } from "@/shared/apidocs";

const { id, time, count, object, body, ok, fails, signedIn, open, ref } = RestDoc;
const positive = { type: "integer", minimum: 1 } as const;

const schemas: Record<string, OpenAPIV3.SchemaObject> = {
  Media: object({
    id,
    uploader_id: { ...id, nullable: true },
    kick_id: { ...id, nullable: true },
    kind: { type: "string", enum: ["IMAGE", "VIDEO"] },
    status: { type: "string", enum: ["PENDING", "READY", "FAILED"] },
    storage_key: { type: "string" },
    url: { type: "string", description: "Where the file is served once uploaded" },
    mime_type: { type: "string" },
    size_bytes: count,
    width: { ...positive, nullable: true },
    height: { ...positive, nullable: true },
    duration_ms: { ...positive, nullable: true },
    position: count,
    created_at: time,
  }),
  UploadTicket: object({
    media: ref("Media"),
    upload: object({
      url: { type: "string", description: "Send the file's bytes here" },
      method: { type: "string", enum: ["PUT"] },
      headers: { type: "object", additionalProperties: { type: "string" }, description: "Send these headers with the upload" },
      expires_at: time,
    }),
  }),
};

/** Docs for mediaRoutes, mounted at /api/media; `local` matches the router's development-only upload route */
export const mediaDocs = (local: boolean): ApiDocPart => ({
  tag: { name: "Media", description: "Photo and video uploads: request a ticket, send the bytes, confirm" },
  schemas,
  paths: {
    "/uploads": {
      post: {
        summary: "Request an upload ticket",
        description: "Step 1. Limits on type, size and video length come from settings. Then PUT the bytes to `upload.url`.",
        security: signedIn,
        requestBody: body(
          {
            kind: { type: "string", enum: ["IMAGE", "VIDEO"] },
            mime_type: { type: "string", example: "image/jpeg" },
            size_bytes: positive,
            width: positive,
            height: positive,
            duration_ms: { ...positive, description: "Videos" },
          },
          ["width", "height", "duration_ms"]
        ),
        responses: { ...ok("UPLOAD_READY", ref("UploadTicket"), 201), ...fails(400, 401, 422) },
      },
    },
    "/{id}/confirm": {
      post: {
        summary: "Confirm the bytes arrived",
        description: "Step 3. Checks the stored file against the ticket; the media is then READY to attach to a kick.",
        security: signedIn,
        parameters: [RestDoc.pathId("id", "Media id from the ticket")],
        responses: { ...ok("UPLOAD_CONFIRMED", ref("Media")), ...fails(401, 404, 409) },
      },
    },
    ...(local && {
      "/local/{token}": {
        put: {
          summary: "Receive the bytes (development only)",
          description: "Step 2 when files are stored on local disk. Use the URL from the ticket as it is; its token carries the permission.",
          security: open,
          parameters: [RestDoc.pathId("token", "Signed token from the ticket's URL")],
          requestBody: { required: true, content: { "application/octet-stream": { schema: { type: "string", format: "binary" } } } },
          responses: { ...ok("UPLOAD_RECEIVED"), ...fails(400, 403) },
        },
      },
    }),
  },
});

/** Docs for adminMediaRoutes, mounted at /api/admin/media */
export const adminMediaDocs: ApiDocPart = {
  tag: { name: "Admin", description: "Admin and moderator tools" },
  paths: {
    "/cleanup": {
      post: {
        summary: "Run the media clean-up now",
        description: "Admins only. Removes files nothing uses; it also runs hourly.",
        security: signedIn,
        responses: { ...ok("MEDIA_CLEANUP_DONE", object({ removed: count, kept: count, failed: count })), ...fails(401, 403) },
      },
    },
  },
};
