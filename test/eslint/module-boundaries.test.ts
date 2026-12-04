import path from "node:path";
import { RuleTester } from "eslint";
import tseslint from "typescript-eslint";
import { describe, it } from "vitest";
import rule from "../../eslint/rules/module-boundaries.mjs";

RuleTester.describe = describe;
RuleTester.it = it;

const src = path.resolve(__dirname, "../../src");
const options = [{ srcDir: src }];
const at = (file: string) => path.join(src, file);
const tester = new RuleTester({ languageOptions: { parser: tseslint.parser } });

tester.run("module-boundaries", rule, {
  valid: [
    { filename: at("modules/kicks/application/Post.ts"), code: 'import { x } from "@/modules/accounts";', options },
    { filename: at("app.ts"), code: 'import { x } from "@/modules/accounts/index";', options },
    { filename: at("modules/accounts/application/Login.ts"), code: 'import { x } from "../ports/UserRepository";', options },
    { filename: at("modules/accounts/infrastructure/PrismaUsers.ts"), code: 'import prisma from "@/prisma/client";', options },
    { filename: at("modules/accounts/http/routes.ts"), code: 'import express from "express";', options },
  ],
  invalid: [
    { filename: at("modules/kicks/application/Post.ts"), code: 'import { x } from "@/modules/accounts/application/Login";', options, errors: [{ messageId: "deepImport" }] },
    { filename: at("modules/kicks/application/Post.ts"), code: 'import { x } from "../../accounts/ports/UserRepository";', options, errors: [{ messageId: "deepImport" }] },
    { filename: at("app.ts"), code: 'export * from "@/modules/accounts/module";', options, errors: [{ messageId: "deepImport" }] },
    { filename: at("modules/accounts/domain/User.ts"), code: 'import { Role } from "@/prisma/generated/client";', options, errors: [{ messageId: "impureLayer" }] },
    { filename: at("modules/accounts/application/Login.ts"), code: 'import jwt from "jsonwebtoken";', options, errors: [{ messageId: "impureLayer" }] },
  ],
});
