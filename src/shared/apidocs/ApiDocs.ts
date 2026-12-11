import { Express } from "express";
import { OpenAPIV3 } from "openapi-types";
import { ApiDocPart, RestApi } from "./ApiDocPart";

const ERROR: OpenAPIV3.SchemaObject = {
  type: "object",
  required: ["success", "code", "message"],
  properties: {
    success: { type: "boolean", enum: [false] },
    code: { type: "string", description: "Stable error code for clients, e.g. VALIDATION_FAILED" },
    message: { type: "string", description: "In the caller's language (Accept-Language)" },
    details: { type: "array", items: { type: "object", properties: { field: { type: "string" }, rule: { type: "string" } } } },
  },
};

export interface MountedApi {
  prefix: string;
  api: RestApi;
}

/**
 * Mounts each REST router and adds its docs at the same path, so the spec
 * lists exactly what the app serves. GraphQL documents itself at /api/graphql.
 */
export class ApiDocs {
  private mounted: MountedApi[] = [];

  constructor(private info: OpenAPIV3.InfoObject) {}

  mount(app: Express, prefix: string, api: RestApi): void {
    app.use(prefix, api.router);
    this.mounted.push({ prefix, api });
  }

  get mounts(): readonly MountedApi[] {
    return this.mounted;
  }

  spec(): OpenAPIV3.Document {
    const paths: OpenAPIV3.PathsObject = {};
    const schemas: Record<string, OpenAPIV3.SchemaObject> = { Error: ERROR };
    const tags = new Map<string, OpenAPIV3.TagObject>();
    for (const { prefix, api } of this.mounted) {
      this.addPart(prefix, api.docs, paths, schemas);
      tags.set(api.docs.tag.name, api.docs.tag);
    }
    return {
      openapi: "3.0.3",
      info: this.info,
      tags: [...tags.values()],
      paths,
      components: { securitySchemes: { bearerAuth: { type: "http", scheme: "bearer", bearerFormat: "JWT" } }, schemas },
    };
  }

  private addPart(prefix: string, part: ApiDocPart, paths: OpenAPIV3.PathsObject, schemas: Record<string, OpenAPIV3.SchemaObject>) {
    for (const [path, item] of Object.entries(part.paths)) {
      const full = path === "/" ? prefix : `${prefix}${path}`;
      const tagged = Object.fromEntries(
        Object.entries(item).map(([method, operation]) => [method, { tags: [part.tag.name], ...(operation as OpenAPIV3.OperationObject) }])
      );
      paths[full] = { ...paths[full], ...tagged };
    }
    Object.assign(schemas, part.schemas);
  }
}
