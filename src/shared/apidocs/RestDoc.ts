import { OpenAPIV3 } from "openapi-types";

type Schema = OpenAPIV3.SchemaObject | OpenAPIV3.ReferenceObject;

/** What each failure status means across the REST API; every error body has the same shape */
const FAILURES: Record<number, string> = {
  400: "Bad input (a malformed body, an invalid code, or a rule the value breaks)",
  401: "Not signed in, or the access token is invalid or expired",
  403: "Signed in but not allowed (wrong role, suspended account)",
  404: "Not found",
  409: "Conflicts with the current state",
  422: "Validation failed; `details` lists each field and the rule it broke",
  429: "Rate limited; try again later",
  503: "Temporarily unavailable (for example the database cannot be reached)",
};

/**
 * Builders for the parts of an operation every route repeats: the success
 * envelope from ApiResponse, the error envelope, bodies, path ids and security.
 */
export class RestDoc {
  static readonly signedIn: OpenAPIV3.SecurityRequirementObject[] = [{ bearerAuth: [] }];
  static readonly open: OpenAPIV3.SecurityRequirementObject[] = [];

  static ref(name: string): OpenAPIV3.ReferenceObject {
    return { $ref: `#/components/schemas/${name}` };
  }

  /** A JSON body whose every listed property is required unless named in `optional` */
  static body(properties: Record<string, Schema>, optional: string[] = []): OpenAPIV3.RequestBodyObject {
    const required = Object.keys(properties).filter((name) => !optional.includes(name));
    return { required: true, content: { "application/json": { schema: { type: "object", properties, required } } } };
  }

  /** The success envelope `{ success, code, message, data }` with `data` in the given shape (null when omitted) */
  static ok(code: string, data?: Schema, status = 200, description = "Success"): OpenAPIV3.ResponsesObject {
    const schema: OpenAPIV3.SchemaObject = {
      type: "object",
      required: ["success", "code", "message", "data"],
      properties: {
        success: { type: "boolean", enum: [true] },
        code: { type: "string", enum: [code] },
        message: { type: "string", description: "In the caller's language (Accept-Language)" },
        data: data ?? { type: "object", nullable: true, enum: [null] },
      },
    };
    return { [status]: { description, content: { "application/json": { schema } } } };
  }

  /** The error responses an operation can return, all in the shared error envelope */
  static fails(...statuses: number[]): OpenAPIV3.ResponsesObject {
    return Object.fromEntries(
      statuses.map((status) => [status, { description: FAILURES[status], content: { "application/json": { schema: RestDoc.ref("Error") } } }])
    );
  }

  static pathId(name: string, description: string): OpenAPIV3.ParameterObject {
    return { name, in: "path", required: true, description, schema: { type: "string" } };
  }

  static object(properties: Record<string, Schema>, required = Object.keys(properties)): OpenAPIV3.SchemaObject {
    return { type: "object", properties, required };
  }

  static readonly id: OpenAPIV3.SchemaObject = { type: "string", format: "uuid" };
  static readonly time: OpenAPIV3.SchemaObject = { type: "string", format: "date-time" };
  static readonly maybeTime: OpenAPIV3.SchemaObject = { type: "string", format: "date-time", nullable: true };
  static readonly count: OpenAPIV3.SchemaObject = { type: "integer", minimum: 0 };
}
