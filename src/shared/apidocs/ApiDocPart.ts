import { Router } from "express";
import { OpenAPIV3 } from "openapi-types";

/**
 * One router's REST docs, written next to the router by the module that owns it.
 * Paths are relative to where the router is mounted and use OpenAPI's `{id}` form.
 */
export interface ApiDocPart {
  tag: OpenAPIV3.TagObject;
  paths: Record<string, OpenAPIV3.PathItemObject>;
  /** Shapes the part's operations refer to with `RestDoc.ref` */
  schemas?: Record<string, OpenAPIV3.SchemaObject>;
}

/** A router and its docs, handed out together so neither ships without the other */
export interface RestApi {
  router: Router;
  docs: ApiDocPart;
}
