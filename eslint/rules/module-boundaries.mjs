import path from "node:path";

/**
 * Enforces docs/rules/0003_modules_and_decoupling.md:
 * 1. Code outside a module imports it only through its index (`@/modules/accounts`).
 * 2. A module's domain/, application/ and ports/ never import frameworks or
 *    adapters (Prisma, Express, JWT, bcrypt, nodemailer); those stay in
 *    infrastructure/ and the transport folders.
 */
const PURE_LAYERS = new Set(["domain", "application", "ports"]);
const FRAMEWORKS = /^(express|jsonwebtoken|bcryptjs|nodemailer|pg|@prisma\/.+|@\/prisma(\/.*)?)$/;

const moduleOf = (srcDir, absolutePath) => {
  const relative = path.relative(path.join(srcDir, "modules"), absolutePath);
  if (relative.startsWith("..") || path.isAbsolute(relative)) return null;
  const [name, ...rest] = relative.split(path.sep);
  return { name, rest: rest.join("/") };
};

const resolve = (srcDir, file, source) => {
  if (source.startsWith("@/")) return path.join(srcDir, source.slice(2));
  if (source.startsWith(".")) return path.resolve(path.dirname(file), source);
  return null;
};

const isIndex = (rest) => rest === "" || /^index(\.ts)?$/.test(rest);

export default {
  meta: {
    type: "problem",
    messages: {
      deepImport: "Import module \"{{name}}\" through its index (@/modules/{{name}}), not \"{{source}}\". See docs/rules/0003_modules_and_decoupling.md.",
      impureLayer: "{{layer}}/ must not import \"{{source}}\"; depend on a port and put the adapter in infrastructure/. See docs/rules/0003_modules_and_decoupling.md.",
    },
    schema: [{ type: "object", properties: { srcDir: { type: "string" } }, additionalProperties: false }],
  },
  create(context) {
    const srcDir = context.options[0]?.srcDir ?? path.join(context.cwd, "src");
    const file = context.filename;
    const importer = moduleOf(srcDir, file);
    const layer = importer?.rest.split("/")[0];

    const check = (node) => {
      if (!node.source || typeof node.source.value !== "string") return;
      const source = node.source.value;

      if (importer && PURE_LAYERS.has(layer) && FRAMEWORKS.test(source)) {
        context.report({ node: node.source, messageId: "impureLayer", data: { layer, source } });
      }

      const resolved = resolve(srcDir, file, source);
      const target = resolved && moduleOf(srcDir, resolved);
      if (!target || target.name === importer?.name || isIndex(target.rest)) return;
      context.report({ node: node.source, messageId: "deepImport", data: { name: target.name, source } });
    };

    return {
      ImportDeclaration: check,
      ExportNamedDeclaration: check,
      ExportAllDeclaration: check,
      ImportExpression: check,
    };
  },
};
