#!/usr/bin/env node
// Keeps the content pages (products, team, contact, support and legal pages) on the shared
// site chrome: the home page's head assets, header, all-apps menu and footer.
// Run after editing index.html's header, menu or footer, before generate-localized-pages.mjs.
// --check fails when a page is out of date.
import fs from "node:fs";
import path from "node:path";
import { ROOT, readHome, chromeParts, between, headerWithPill, menuIcon, pillLabel, PAGE_ASSETS } from "./site-chrome.mjs";

const MESSAGES = JSON.parse(fs.readFileSync(path.join(ROOT, "i18n/messages.json"), "utf8")).en;

// key: the page name shown in the header pill. app: show that app's icon. doc: long-form text page.
// ads: false keeps Google Analytics and AdSense off the app support and policy pages, as before.
export const CONTENT_PAGES = [
  { file: "projects/index.html", route: "/projects/", key: "nav_projects" },
  { file: "team/index.html", route: "/team/", key: "nav_team" },
  { file: "contact/index.html", route: "/contact/", key: "hv2_nav_contact" },
  { file: "privacy/index.html", route: "/privacy/", key: "hv2_footer_privacy", doc: true },
  { file: "hobocode/support/index.html", route: "/hobocode/support/", ads: false, key: "hv2_apps_hobocode_name", app: true, doc: true },
  { file: "hobocode/privacy/index.html", route: "/hobocode/privacy/", ads: false, key: "hv2_apps_hobocode_name", app: true, doc: true },
  { file: "hobocode/terms/index.html", route: "/hobocode/terms/", ads: false, key: "hv2_apps_hobocode_name", app: true, doc: true },
  { file: "mongle/privacy/index.html", route: "/mongle/privacy/", ads: false, key: "hv2_apps_mongle_name", app: true, doc: true },
  { file: "mongle/support/index.html", route: "/mongle/support/", ads: false, key: "hv2_apps_mongle_name", app: true, doc: true },
  { file: "ramgnote/privacy/index.html", route: "/ramgnote/privacy/", ads: false, key: "ramgnote_name", doc: true },
  { file: "ramgnote/support/index.html", route: "/ramgnote/support/", ads: false, key: "ramgnote_name", doc: true },
];

function replaceBetween(html, start, end, replacement) {
  const a = html.indexOf(start);
  const b = html.indexOf(end, a);
  if (a < 0 || b < 0) throw new Error("missing " + start);
  return html.slice(0, a) + replacement + html.slice(b + end.length);
}

// One-time move from the old topbar layout. Leaves the page ready for applyChrome.
const FONTS_END = 'pretendardvariable-dynamic-subset.min.css" />';
const ADS_END = 'crossorigin="anonymous"></script>';

function migrateOldLayout(html) {
  if (!html.includes('<header class="topbar')) return html;
  html = html.replace(html.includes("adsbygoogle")
    ? /<link\s+rel="stylesheet"\s+href="https:\/\/fonts\.googleapis\.com[\s\S]*?crossorigin="anonymous"><\/script>/
    : /<link\s+rel="stylesheet"\s+href="https:\/\/fonts\.googleapis\.com[\s\S]*?pretendardvariable-dynamic-subset\.min\.css" \/>/, "<!--chrome-head-->");
  html = html.replace(/\n\s*<link rel="stylesheet" href="(?:\.\.\/)*styles\.css" \/>/, "");
  html = html.replace(/\n\s*<script src="(?:\.\.\/)*script\.js"><\/script>/, "");
  html = html.replace(/<body>[\s\S]*?<header class="topbar[\s\S]*?<\/header>/, '<body>\n    <a class="skip" href="#main" data-i18n="hv2_nav_skip">Skip to content</a>\n    <!--chrome-header-->\n    <main id="main" class="pg-main">');
  html = html.replace(/<footer class="site-footer">[\s\S]*?<\/footer>/, "<!--chrome-footer-->");
  // Breadcrumbs move into the dark page hero.
  html = html.replace(/\n\s*<nav class="crumbs[^"]*"[^>]*>([\s\S]*?)<\/nav>\n([\s\S]*?<section class="page-hero[^>]*>)/, (m, inner, heroOpen) => {
    const items = [...inner.matchAll(/<(a|span)\b([^>]*)>([\s\S]*?)<\/\1>/g)].filter((x) => x[3].trim() !== "/");
    const lis = items.map((x) => (x[1] === "a" ? "<li><a" + x[2] + ">" + x[3] + "</a></li>" : '<li aria-current="page"><span' + x[2].replace(/\saria-current="page"/, "") + ">" + x[3] + "</span></li>")).join("");
    return "\n" + heroOpen + '\n        <nav aria-label="Breadcrumb" data-i18n-aria-label="aria_breadcrumb"><ol class="crumbs">' + lis + "</ol></nav>";
  });
  // The hero animates in on load; everything below reveals on scroll.
  html = html.replace(/(<section class="page-hero[^"]*?) reveal"/g, '$1"').replace(/ data-reveal(?=[ >])/g, "");
  return html.replace(/class="([^"]*?)\breveal\b([^"]*)"/g, (m, a, b) => 'class="' + (a + "rv" + b).replace(/\s+/g, " ").trim() + '"');
}

export function applyChrome(html, page, home) {
  const chrome = chromeParts(home, page.route);
  const icon = page.app ? menuIcon(chrome.menu, page.key, 32) : "";
  if (page.app && !icon) throw new Error(page.file + ": no menu icon for " + page.key);
  const header = headerWithPill(chrome.header, pillLabel(page.key, MESSAGES[page.key], icon), !icon);

  html = migrateOldLayout(html);
  html = html.replace(/<meta name="viewport" content="[^"]*" \/>/, '<meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover" />');
  html = html.includes("<script>(function(d,l){")
    ? replaceBetween(html, "<script>(function(d,l){", "</script>", chrome.boot)
    : html.replace(/(<meta name="viewport"[^>]*\/>)/, "$1\n    " + chrome.boot);
  if (!html.includes('<meta name="theme-color"')) html = html.replace(/(\n\s*<link rel="icon")/, '\n    <meta name="theme-color" content="#171815" />$1');
  const ads = page.ads !== false;
  const headAssets = ads ? chrome.headAssets : chrome.headAssets.slice(0, chrome.headAssets.indexOf(FONTS_END) + FONTS_END.length);
  html = html.includes("<!--chrome-head-->")
    ? html.replace("<!--chrome-head-->", headAssets)
    : replaceBetween(html, '<link rel="stylesheet" href="https://fonts.googleapis.com', ads ? ADS_END : FONTS_END, headAssets);
  if (!html.includes("/assets/home/v2/page.css")) html = html.replace(/\n  <\/head>/, "\n    " + PAGE_ASSETS.join("\n    ") + "\n  </head>");
  html = html.replace(/<body\b[^>]*>/, '<body class="hv2 ap pg' + (page.doc ? " pg-doc" : "") + '">');
  html = html.includes("<!--chrome-header-->")
    ? html.replace("<!--chrome-header-->", header + "\n    " + chrome.menu)
    : html.slice(0, html.indexOf('<header class="hd" id="hd">')) + header + "\n    " + chrome.menu + "\n    " + html.slice(html.indexOf('<main id="main"'));
  html = html.includes("<!--chrome-footer-->")
    ? html.replace("<!--chrome-footer-->", chrome.footer)
    : replaceBetween(html, '<footer class="ft">', "</footer>", chrome.footer);
  return html;
}

function main() {
  const check = process.argv.includes("--check");
  const home = readHome();
  const stale = [];
  for (const page of CONTENT_PAGES) {
    const file = path.join(ROOT, page.file);
    const before = fs.readFileSync(file, "utf8");
    const after = applyChrome(before, page, home);
    if (after === before) continue;
    stale.push(page.file);
    if (!check) fs.writeFileSync(file, after);
  }
  if (check && stale.length) {
    console.error("Content pages are out of date: " + stale.join(", ") + "\nRun node scripts/sync-page-chrome.mjs");
    process.exit(1);
  }
  console.log(check ? "Content page chrome is up to date (" + CONTENT_PAGES.length + ")." : "Synced chrome on " + stale.length + " content pages.");
}

if (process.argv[1] && path.resolve(process.argv[1]) === path.join(ROOT, "scripts/sync-page-chrome.mjs")) main();
