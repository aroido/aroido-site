#!/usr/bin/env node
// Every internal href/src on a sitemap page must point at a file that exists in the repo.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT_DIR = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const sitemap = fs.readFileSync(path.join(ROOT_DIR, "sitemap.xml"), "utf8");
const routes = [...sitemap.matchAll(/<loc>https:\/\/aroido\.com(\/[^<]*)<\/loc>/g)].map((m) => m[1]);
const exists = (rel) => [rel, path.join(rel, "index.html"), rel + ".html"].some((c) => {
  const full = path.join(ROOT_DIR, c);
  return fs.existsSync(full) && fs.statSync(full).isFile();
});
const errors = [];

for (const route of routes) {
  const file = path.join(ROOT_DIR, route, route.endsWith("/") ? "index.html" : "");
  if (!fs.existsSync(file)) {
    errors.push(`sitemap route has no file: ${route}`);
    continue;
  }
  const html = fs.readFileSync(file, "utf8");
  for (const [, raw] of html.matchAll(/\s(?:href|src)="([^"#?]+)/g)) {
    if (/^(https?:|mailto:|tel:|data:|javascript:|\/\/)/.test(raw)) continue;
    const target = new URL(raw, "https://aroido.com" + route).pathname;
    if (target === "/") continue;
    if (!exists(decodeURIComponent(target).replace(/^\//, ""))) errors.push(`${route} -> ${target}`);
  }
}

if (errors.length) {
  console.error([...new Set(errors)].join("\n"));
  process.exit(1);
}
console.log(`internal links: ${routes.length} routes ok`);
