// Shared site chrome (head assets, header, all-apps menu, footer) taken from the home page.
// App detail pages, content pages and the blog all reuse it so every page has the same header.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { PUBLIC_LOCALES, DEFAULT_LOCALE, localizeUrl, localizeHref } from "./i18n-locales.mjs";

export const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

export function readHome() {
  return fs.readFileSync(path.join(ROOT, "index.html"), "utf8");
}

export function between(html, start, end) {
  const a = html.indexOf(start);
  const b = html.indexOf(end, a);
  if (a < 0 || b < 0) throw new Error("Home markup changed: missing " + start);
  return html.slice(a, b + end.length);
}

export function esc(v) {
  return String(v).replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;").replaceAll("'", "&#39;");
}

// Home-relative anchors point back at the home sections.
export const homeLinks = (s) => s.replace(/href="#(apps|news|studio)"/g, 'href="/#$1"').replace(/href="#top"/g, 'href="/"');

// Language links go to the same page in each locale.
export function langLinks(s, cls, route) {
  return s.replace(new RegExp('<a class="' + cls + '" href="[^"]*" hreflang="([^"]+)"', "g"),
    (m, hl) => '<a class="' + cls + '" href="' + localizeUrl(route, PUBLIC_LOCALES.find((l) => l.hreflang === hl).code) + '" hreflang="' + hl + '"');
}

export function chromeParts(home, route) {
  const menu = homeLinks(between(home, '<div class="menu" id="menu"', "\n    </div>\n    <main")).replace(/\n    <main$/, "");
  return {
    menu,
    header: langLinks(homeLinks(between(home, '<header class="hd" id="hd">', "</header>")), "lp", route),
    footer: langLinks(homeLinks(between(home, '<footer class="ft">', "</footer>")), "fl-lang", route),
    boot: between(home, "<script>(function(d,l){", "</script>"),
    headAssets: between(home, '<link rel="stylesheet" href="https://fonts.googleapis.com', 'crossorigin="anonymous"></script>'),
  };
}

// App icon markup from the all-apps menu entry whose name uses nameKey.
export function menuEntries(menu) {
  return [...menu.matchAll(/<a class="mapp"[^>]*href="([^"]+)"[^>]*>(<img[^>]*>|<span class="tile[\s\S]*?<\/span>)<span>([\s\S]*?)<\/span><\/a>/g)];
}

export function menuIcon(menu, nameKey, size) {
  const own = menuEntries(menu).find((m) => m[3].includes('data-i18n="' + nameKey + '"'));
  if (!own) return "";
  return own[2].replace(/width="\d+" height="\d+"/, 'width="' + size + '" height="' + size + '"');
}

// Header with the centre pill naming the current page, optionally with an app icon.
export function headerWithPill(header, inner, plain = false) {
  return header.replace(/<div class="idx">[\s\S]*?<\/a><\/div>/, '<div class="idx"><a class="ap-pill' + (plain ? " pg-pill" : "") + '" href="#main">' + inner + "</a></div>");
}

export function pillLabel(key, text, icon = "") {
  return icon + '<span data-i18n="' + key + '">' + esc(text) + "</span>";
}

// Localizes chrome markup for pages rendered once per locale (the blog).
export function localizeChrome(html, messages, localeCode) {
  const get = (key) => {
    const own = messages[localeCode] && messages[localeCode][key];
    const fallback = messages[DEFAULT_LOCALE] && messages[DEFAULT_LOCALE][key];
    return typeof own === "string" ? own : typeof fallback === "string" ? fallback : "";
  };
  let out = html.replace(/<([a-z0-9-]+)\b([^>]*\sdata-i18n="([^"]+)"[^>]*)>([\s\S]*?)<\/\1>/gi, (m, tag, attrs, key) => {
    const v = get(key);
    return v ? "<" + tag + attrs + ">" + esc(v) + "</" + tag + ">" : m;
  });
  out = out.replace(/<([a-z0-9-]+)\b([^>]*\sdata-i18n-aria-label="([^"]+)"[^>]*)>/gi, (m, tag, attrs, key) => {
    const v = get(key);
    if (!v) return m;
    const next = /\saria-label="[^"]*"/i.test(attrs) ? attrs.replace(/\saria-label="[^"]*"/i, ' aria-label="' + esc(v) + '"') : attrs + ' aria-label="' + esc(v) + '"';
    return "<" + tag + next + ">";
  });
  return out.replace(/\shref="([^"]+)"/g, (m, href) => {
    const next = localizeHref(href, localeCode);
    return next === href ? m : ' href="' + esc(next) + '"';
  });
}

// Stylesheets and scripts every content page loads after the shared head assets.
export const PAGE_ASSETS = [
  '<link rel="stylesheet" href="/assets/home/v2/home.css" />',
  '<link rel="stylesheet" href="/assets/home/v2/app.css" />',
  '<link rel="stylesheet" href="/assets/home/v2/page.css" />',
  '<script src="/assets/home/v2/app.js" defer></script>',
  '<script src="/assets/home/v2/page.js" defer></script>',
];
