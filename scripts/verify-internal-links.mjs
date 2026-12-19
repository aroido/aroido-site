#!/usr/bin/env node
// Every internal href/src on a served HTML page must point at a file that exists in the repo
// and is not dropped from the deployment by .vercelignore.
import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const ROOT_DIR = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const ignored = fs.existsSync(path.join(ROOT_DIR, ".vercelignore"))
  ? fs.readFileSync(path.join(ROOT_DIR, ".vercelignore"), "utf8").split("\n").map((l) => l.trim()).filter((l) => l && !l.startsWith("#")).map((l) => l.replace(/^\//, ""))
  : [];
const isIgnored = (rel) => ignored.some((p) => rel === p || rel.startsWith(p + "/"));
const exists = (rel) => [rel, path.join(rel, "index.html"), rel + ".html"].find((c) => {
  const full = path.join(ROOT_DIR, c);
  return fs.existsSync(full) && fs.statSync(full).isFile();
});
const sitemap = fs.readFileSync(path.join(ROOT_DIR, "sitemap.xml"), "utf8");
const routes = [...sitemap.matchAll(/<loc>https:\/\/aroido\.com(\/[^<]*)<\/loc>/g)].map((m) => m[1]);
const tracked = execFileSync("git", ["ls-files", "*.html"], { cwd: ROOT_DIR, encoding: "utf8" }).split("\n").filter(Boolean);
const errors = [];

for (const route of routes) {
  if (!exists(route.replace(/^\//, "") || "index.html")) errors.push("sitemap route has no file: " + route);
  if (isIgnored(route.replace(/^\//, "").replace(/\/$/, ""))) errors.push("sitemap route is ignored by .vercelignore: " + route);
}
for (const rel of tracked) {
  if (isIgnored(rel) || !fs.existsSync(path.join(ROOT_DIR, rel))) continue;
  const route = "/" + rel.replace(/index\.html$/, "");
  const html = fs.readFileSync(path.join(ROOT_DIR, rel), "utf8");
  for (const [, raw] of html.matchAll(/\s(?:href|src|poster)="([^"#?]+)/g)) {
    if (/^(https?:|mailto:|tel:|data:|javascript:|\/\/)/.test(raw) || raw.includes("{")) continue;
    const target = new URL(raw, "https://aroido.com" + route).pathname;
    if (target === "/") continue;
    const relTarget = decodeURIComponent(target).replace(/^\//, "");
    const found = exists(relTarget);
    if (!found) errors.push(route + " -> " + target);
    else if (isIgnored(found)) errors.push(route + " -> " + target + " (excluded by .vercelignore)");
  }
}

if (errors.length) {
  console.error([...new Set(errors)].join("\n"));
  process.exit(1);
}
console.log("internal links: " + routes.length + " sitemap routes, " + tracked.length + " HTML files ok");

