import { Express } from "express";
import swaggerUi from "swagger-ui-express";
import { ApiDocs } from "./ApiDocs";

/** Serves the Swagger page at /api/docs and the spec at /api/docs.json; call after every router is mounted */
export class ApiDocsPage {
  static serve(app: Express, docs: ApiDocs): void {
    const spec = docs.spec();
    app.get("/api/docs.json", (_req, res) => void res.json(spec));
    app.use("/api/docs", swaggerUi.serve, swaggerUi.setup(spec, { swaggerOptions: { persistAuthorization: true } }));
  }
}
