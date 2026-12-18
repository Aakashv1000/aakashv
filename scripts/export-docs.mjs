// Copies the static export (out/) into docs/ for GitHub Pages,
// preserving the custom-domain CNAME and disabling Jekyll (which
// would otherwise hide Next's `_next/` asset folder).
import { cpSync, existsSync, readFileSync, rmSync, writeFileSync, mkdirSync } from "node:fs";
import { resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const out = resolve(root, "out");
const docs = resolve(root, "docs");
const cnamePath = resolve(docs, "CNAME");

if (!existsSync(out)) {
  console.error("out/ not found — run `next build` first.");
  process.exit(1);
}

const cname = existsSync(cnamePath) ? readFileSync(cnamePath, "utf8").trim() : "aakashv.com";

rmSync(docs, { recursive: true, force: true });
mkdirSync(docs, { recursive: true });
cpSync(out, docs, { recursive: true });
writeFileSync(cnamePath, cname + "\n");
writeFileSync(resolve(docs, ".nojekyll"), "");

console.log(`Exported out/ -> docs/ (CNAME: ${cname})`);
