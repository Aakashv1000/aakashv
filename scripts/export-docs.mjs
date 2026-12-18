// Copies the static export (out/) into both dist/ and docs/ so Cloudflare
// Workers Builds (which serves aakashvashishtha.com) and GitHub Pages both
// find the static bundle regardless of which output directory is configured.
import { cpSync, existsSync, mkdirSync, rmSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const out = resolve(root, "out");
const dist = resolve(root, "dist");
const docs = resolve(root, "docs");
const domain = "aakashvashishtha.com";

if (!existsSync(out)) {
  console.error("out/ not found — run `next build` first.");
  process.exit(1);
}

for (const target of [dist, docs]) {
  rmSync(target, { recursive: true, force: true });
  mkdirSync(target, { recursive: true });
  cpSync(out, target, { recursive: true });
}

writeFileSync(resolve(docs, "CNAME"), domain + "\n");
writeFileSync(resolve(docs, ".nojekyll"), "");

console.log(`Exported out/ -> dist/ and docs/ (CNAME: ${domain})`);
