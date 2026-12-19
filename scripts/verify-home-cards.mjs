#!/usr/bin/env node
// Each home shelf card and hero slide may show one primary action and at most one secondary link.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { PUBLIC_LOCALES, localizePath } from "./i18n-locales.mjs";

const ROOT_DIR = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const errors = [];

for (const locale of PUBLIC_LOCALES) {
  const code = typeof locale === "string" ? locale : locale.code;
  const rel = localizePath("/", code).replace(/^\/|\/$/g, "");
  const file = path.join(ROOT_DIR, rel, "index.html");
  if (!fs.existsSync(file)) continue;
  const html = fs.readFileSync(file, "utf8");
  const groups = [
    ...[...html.matchAll(/<div class="row">([\s\S]*?)<\/div>/g)].map((m) => ["shelf card", m[1]]),
    ...[...html.matchAll(/<div class="ctas">([\s\S]*?)<\/div>/g)].map((m) => ["hero slide", m[1]]),
  ];
  for (const [kind, body] of groups) {
    const secondary = [...body.matchAll(/<a class="btn (?:ghostbtn|second)[^"]*"[^>]*>([^<]*)<\/a>/g)];
    if (secondary.length > 1) {
      errors.push(`${path.relative(ROOT_DIR, file)}: ${kind} has ${secondary.length} secondary links (${secondary.map((m) => m[1]).join(", ")})`);
    }
  }
}

// Each all-apps menu entry must open the detail page of the app it names.
const pages = fs.readdirSync(path.join(ROOT_DIR, "scripts/app-pages")).filter((f) => f.endsWith(".json"))
  .map((f) => JSON.parse(fs.readFileSync(path.join(ROOT_DIR, "scripts/app-pages", f), "utf8")));
const slugByName = new Map(pages.map((p) => [p.nameKey, p.slug]));
for (const locale of PUBLIC_LOCALES) {
  const rel = localizePath("/", locale.code).replace(/^\/|\/$/g, "");
  const file = path.join(ROOT_DIR, rel, "index.html");
  const html = fs.readFileSync(file, "utf8");
  for (const [, href, nameKey] of html.matchAll(/<a class="mapp"[^>]*href="([^"]+)"[^>]*>[\s\S]*?data-i18n="(hv2_apps_[a-z0-9]+_name)"/g)) {
    const slug = slugByName.get(nameKey);
    if (!slug || !href.endsWith("/projects/" + slug + "/")) errors.push(path.relative(ROOT_DIR, file) + ": menu entry " + nameKey + " links to " + href);
  }
}


if (errors.length) {
  console.error(errors.join("\n"));
  process.exit(1);
}
console.log("home cards: ok");
