import tseslint from "typescript-eslint";
import moduleBoundaries from "./eslint/rules/module-boundaries.mjs";

const TEXT = ":matches(Literal[value=/[A-Za-z]/], TemplateLiteral)";
const VAULT = "Write it in src/messages and use t() (docs/rules/0001_engineering_rules.md, section 10).";

/**
 * Message vault enforcement: no hard-coded text in responses, errors or logs.
 * Codes (ErrorCode.X) and vault calls (t(...)) pass; string literals don't.
 */
export default tseslint.config(
  { ignores: ["build/**", "node_modules/**", "scratch/**", "src/prisma/generated/**", "src/messages/**", "git-script.js"] },
  {
    files: ["src/**/*.ts", "prisma.config.ts"],
    languageOptions: { parser: tseslint.parser },
    plugins: { kickombo: { rules: { "module-boundaries": moduleBoundaries } } },
    rules: {
      "kickombo/module-boundaries": "error",
      "no-restricted-syntax": [
        "error",
        { selector: `NewExpression[callee.name=/Error$/] > ${TEXT}.arguments`, message: `Error text is hard-coded. ${VAULT}` },
        { selector: `CallExpression[callee.object.name=/^(log|console)$/] > ${TEXT}.arguments`, message: `Log text is hard-coded. ${VAULT}` },
        { selector: `CallExpression[callee.property.name=/^(json|send)$/] > ${TEXT}.arguments`, message: `Response text is hard-coded. ${VAULT}` },
        { selector: `Property[key.name=/^(message|messsage|error)$/] > ${TEXT}.value`, message: `Message text is hard-coded. ${VAULT}` },
      ],
    },
  }
);
