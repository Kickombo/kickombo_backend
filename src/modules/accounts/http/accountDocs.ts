import { ApiDocPart, RestDoc } from "@/shared/apidocs";
import { accountSchemas } from "./accountSchemas";

const { body, ok, fails, signedIn, ref } = RestDoc;

/** Docs for accountRoutes, mounted at /api/users */
export const accountDocs: ApiDocPart = {
  tag: { name: "Account", description: "The signed-in person's own account" },
  schemas: accountSchemas,
  paths: {
    "/profile": {
      get: {
        summary: "Read my account",
        security: signedIn,
        responses: { ...ok("PROFILE_RETRIEVED", ref("Account")), ...fails(401, 404) },
      },
    },
    "/me": {
      delete: {
        summary: "Delete my account",
        description: "Needs the password. Removes the account and everything it owns; other people's counts are corrected.",
        security: signedIn,
        requestBody: body({ password: { type: "string" } }),
        responses: { ...ok("ACCOUNT_DELETED"), ...fails(401, 422) },
      },
    },
  },
};
