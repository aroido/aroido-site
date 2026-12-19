// Builds the English source of each app detail page (projects/<slug>/index.html) from
// scripts/app-pages/<slug>.json and merges its strings into i18n/messages.json.
// Run before scripts/generate-localized-pages.mjs, which writes the other locales.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { PUBLIC_LOCALES, SITE_URL, localizeUrl } from "./i18n-locales.mjs";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const DATA_DIR = path.join(ROOT, "scripts/app-pages");
const MESSAGES_PATH = path.join(ROOT, "i18n/messages.json");
const ARROW = '<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';

export function loadAppPages() {
  return fs.readdirSync(DATA_DIR).filter((f) => f.endsWith(".json")).sort()
    .map((f) => JSON.parse(fs.readFileSync(path.join(DATA_DIR, f), "utf8")));
}

function esc(v) {
  return String(v).replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;").replaceAll("'", "&#39;");
}

function between(html, start, end) {
  const a = html.indexOf(start);
  const b = html.indexOf(end, a);
  if (a < 0 || b < 0) throw new Error("Home markup changed: missing " + start);
  return html.slice(a, b + end.length);
}

// Media with per-locale variants: src points at English, data-media-src-<key> swaps it per locale.
function media(pattern, keys, attr = "src") {
  const base = pattern.replace("{k}", keys.includes("en") ? "en" : keys[0]);
  const variants = keys.filter((k) => k !== "en").map((k) => " data-media-" + attr + "-" + k + '="' + pattern.replace("{k}", k) + '"').join("");
  return " " + attr + '="' + base + '"' + variants;
}

function build(page, msg, home) {
  const en = (k) => {
    const v = msg.en[k];
    if (typeof v !== "string") throw new Error(page.slug + ": missing English message " + k);
    return v;
  };
  const t = (k, tag = "span", attrs = "") => "<" + tag + attrs + ' data-i18n="' + k + '">' + esc(en(k)) + "</" + tag + ">";
  const route = "/projects/" + page.slug + "/";
  const url = SITE_URL + route;
  const name = en(page.nameKey);

  // Shared chrome from the home page, pointed back at the home sections.
  const homeLinks = (s) => s.replace(/href="#(apps|news|studio)"/g, 'href="/#$1"').replace(/href="#top"/g, 'href="/"');
  const langLinks = (s, cls) => s.replace(new RegExp('<a class="' + cls + '" href="[^"]*" hreflang="([^"]+)"', "g"),
    (m, hl) => '<a class="' + cls + '" href="' + localizeUrl(route, PUBLIC_LOCALES.find((l) => l.hreflang === hl).code) + '" hreflang="' + hl + '"');
  const pill = '<div class="idx"><a class="ap-pill" href="#top"><img src="' + page.icon + '" alt="" width="32" height="32">' + t(page.nameKey) + "</a></div>";
  let header = homeLinks(between(home, '<header class="hd" id="hd">', "</header>"));
  header = header.replace(/<div class="idx">[\s\S]*?<\/a><\/div>/, pill);
  header = langLinks(header, "lp");
  const menu = homeLinks(between(home, '<div class="menu" id="menu"', "\n    </div>\n    <main"))
    .replace(/\n    <main$/, "");
  const footer = langLinks(homeLinks(between(home, '<footer class="ft">', "</footer>")), "fl-lang");
  const boot = between(home, "<script>(function(d,l){", "</script>");
  const headAssets = between(home, '<link rel="stylesheet" href="https://fonts.googleapis.com', 'crossorigin="anonymous"></script>');

  const h = page.hero;
  const chips = h.chips.map((k, i) => '<span class="ap-chip c' + i + '" aria-hidden="true"><i>' + String(i + 1).padStart(2, "0") + "</i>" + t(k) + "</span>").join("");
  const video = '<video autoplay muted loop playsinline preload="metadata"' + media(h.video.poster, h.video.keys, "poster") + media(h.video.src, h.video.keys) + "></video>";
  const hero = [
    '<section class="ap-hero" id="top" aria-labelledby="apTitle">',
    '<span class="ap-glow g1" aria-hidden="true"></span><span class="ap-glow g2" aria-hidden="true"></span>',
    '<div class="wrap"><div>',
    '<nav aria-label="Breadcrumb" data-i18n-aria-label="aria_breadcrumb"><ol class="crumbs in" style="--i:0"><li><a href="/">Aroido</a></li><li><a href="/#apps" data-i18n="hv2_nav_apps">' + esc(en("hv2_nav_apps")) + '</a></li><li aria-current="page">' + t(page.nameKey) + "</li></ol></nav>",
    '<div class="ap-id in" style="--i:1"><img src="' + page.icon + '" alt="" width="60" height="60">' + t(h.kickerKey, "p") + "</div>",
    t(page.nameKey, "h1", ' class="ap-h1 phr in" id="apTitle" style="--i:2"'),
    t(h.leadKey, "p", ' class="ap-lead phr in" style="--i:3"'),
    t(h.descKey, "p", ' class="ap-desc in" style="--i:4"'),
    '<div class="ap-ctas in" style="--i:5"><a class="btn primary on-dark" href="' + page.play.url + '" data-track-event="product_card_click" data-track-label="app_page_' + page.app + '">' + t(page.play.labelKey) + ' <span class="arr">' + ARROW + "</span></a>" +
      (h.secondary ? '<a class="btn line" href="' + h.secondary.href + '">' + t(h.secondary.labelKey) + "</a>" : "") + "</div>",
    '<ul class="facts in" style="--i:6">' + h.facts.map((k) => t(k, "li")).join("") + "</ul>",
    "</div>",
    '<div class="ap-stage">' + chips + '<div class="ap-phone"><div class="scr">' + video + "</div></div></div>",
    "</div></section>",
  ].join("\n        ");

  const st = page.steps;
  const steps = st ? [
    '<section class="ap-sec" id="' + st.id + '" aria-labelledby="stepsTitle"><div class="wrap">',
    t(st.kickerKey, "p", ' class="kicker"'),
    t(st.titleKey, "h2", ' class="h2 phr rv" id="stepsTitle"'),
    st.subKey ? t(st.subKey, "p", ' class="ap-sub rv"') : "",
    '<ol class="steps">' + st.items.map(([v, b, gst], i) => '<li class="step rv" style="transition-delay:' + i * 70 + 'ms"><div class="gest ' + gst + '" aria-hidden="true"><span class="f"></span>' + (gst === "hold" ? '<span class="bar"></span>' : "") + '</div><div><h3><i>' + String(i + 1).padStart(2, "0") + "</i>" + t(v) + "</h3>" + t(b, "p") + "</div></li>").join("") + "</ol>",
    st.shots ? '<div class="shots">' + st.shots.map(([src, keys, cap], i) => '<figure class="shot rv" style="transition-delay:' + i * 90 + 'ms"><div class="ap-phone"><div class="scr"><img' + media(src, keys) + ' alt="" width="540" height="960" loading="lazy"></div></div>' + t(cap, "figcaption") + "</figure>").join("") + "</div>" : "",
    "</div></section>",
  ].join("\n        ") : "";

  const mo = page.modes;
  const modes = mo ? [
    '<section class="ap-sec dark" id="modes" aria-labelledby="modesTitle"><div class="wrap">',
    t(mo.kickerKey, "p", ' class="kicker"'),
    t(mo.titleKey, "h2", ' class="h2 phr rv" id="modesTitle"'),
    '<div class="modes">' + mo.items.map(([tk, tag, b, img], i) => '<article class="mode rv" style="transition-delay:' + i * 90 + 'ms"><div class="pic"><img' + media(img, mo.imgKeys) + ' alt="" width="540" height="900" loading="lazy"></div><div class="txt">' + t(tag, "p", ' class="tag"') + t(tk, "h3", ' class="phr"') + t(b, "p") + "</div></article>").join("") + "</div>",
    "</div></section>",
  ].join("\n        ") : "";

  const mq = page.marquee;
  const half = mq ? Math.ceil(mq.items.length / 2) : 0;
  const row = (items, rev) => '<div class="marq' + (rev ? " rev" : "") + '"><ul>' + items.map(([n, no]) => "<li>" + t(n, "b") + t(no, "small") + "</li>").join("") +
    items.map(([n, no]) => '<li aria-hidden="true">' + t(n, "b") + t(no, "small") + "</li>").join("") + "</ul></div>";
  const marquee = mq ? [
    '<section class="ap-sec" id="guests" aria-labelledby="guestsTitle"><div class="wrap">',
    t(mq.kickerKey, "p", ' class="kicker"'),
    t(mq.titleKey, "h2", ' class="h2 phr rv" id="guestsTitle"'),
    t(mq.subKey, "p", ' class="ap-sub rv"'),
    "</div>",
    row(mq.items.slice(0, half), false),
    row(mq.items.slice(half), true),
    "</section>",
  ].join("\n        ") : "";

  const inf = page.info;
  const info = [
    '<section class="ap-sec" id="info" aria-labelledby="infoTitle"><div class="wrap glance">',
    "<div>" + t(inf.kickerKey, "p", ' class="kicker"') + t(inf.titleKey, "h2", ' class="h2 phr rv" id="infoTitle"') + "</div>",
    "<dl>" + inf.rows.map(([label, v]) => "<div>" + t(label, "dt") + (v.key ? t(v.key, "dd") : v.link ? '<dd><a href="' + v.link + '">' + esc(v.text) + "</a></dd>" : "<dd>" + esc(v.text) + "</dd>") + "</div>").join("") + "</dl>",
    "</div></section>",
  ].join("\n        ");

  const fq = page.faq;
  const faq = [
    '<section class="ap-sec" id="faq" aria-labelledby="faqTitle" style="padding-top:0"><div class="wrap faq">',
    '<div><p class="kicker">FAQ</p>' + t(fq.titleKey, "h2", ' class="h2 phr rv" id="faqTitle"') + "</div>",
    '<div class="qa">' + fq.items.map(([q, a], i) => '<div class="q" data-open="false"><h3><button type="button" aria-expanded="false" aria-controls="qa' + i + '" id="qb' + i + '">' + t(q) + '<span class="pm" aria-hidden="true"></span></button></h3><div class="qa-body" id="qa' + i + '" role="region" aria-labelledby="qb' + i + '"><div>' + t(a, "p") + "</div></div></div>").join("") + "</div>",
    "</div></section>",
  ].join("\n        ");

  const end = '<section class="ap-end" aria-labelledby="endTitle"><div class="wrap">' + t(page.end.titleKey, "h2", ' class="phr rv" id="endTitle"') + t(page.end.subKey, "p", ' class="rv"') +
    '<a class="btn rv" href="' + page.play.url + '" data-track-event="product_card_click" data-track-label="app_page_' + page.app + '_end">' + t(page.play.labelKey) + ' <span class="arr">' + ARROW + "</span></a></div></section>";

  const others = [...menu.matchAll(/<a class="mapp"[^>]*href="([^"]+)"[^>]*>([\s\S]*?)<\/a>/g)]
    .filter((m) => !m[2].includes('data-i18n="' + page.nameKey + '"'))
    .map((m) => '<a href="' + m[1] + '">' + m[2] + "</a>").join("");
  const more = '<section class="ap-sec" id="more" aria-labelledby="moreTitle" style="padding-top:96px"><div class="wrap">' + t("app_more_title", "h2", ' class="h2 phr rv" id="moreTitle"') + '<div class="more">' + others + "</div></div></section>";

  const ld = page.ld;
  const graph = {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "WebPage", "@id": url + "#webpage", url, name: en(page.titleKey), description: en(page.descriptionKey), inLanguage: "en-US", isPartOf: { "@id": SITE_URL + "/#website" }, about: { "@id": url + "#app" }, breadcrumb: { "@id": url + "#breadcrumb" } },
      { "@type": "BreadcrumbList", "@id": url + "#breadcrumb", itemListElement: [
        { "@type": "ListItem", position: 1, name: "Aroido", item: SITE_URL + "/" },
        { "@type": "ListItem", position: 2, name: en("hv2_nav_apps"), item: SITE_URL + "/#apps" },
        { "@type": "ListItem", position: 3, name, item: url }] },
      { "@type": ld.type, "@id": url + "#app", name, alternateName: page.alternateName, url: page.play.url, mainEntityOfPage: url, description: en(page.hero.descKey), image: page.ogImage,
        genre: ld.genre, gamePlatform: ld.gamePlatform, operatingSystem: ld.operatingSystem, applicationCategory: ld.applicationCategory, playMode: ld.playMode, numberOfPlayers: ld.numberOfPlayers,
        offers: { "@type": "Offer", price: ld.price, priceCurrency: "USD", availability: "https://schema.org/InStock" },
        publisher: { "@type": "Organization", "@id": SITE_URL + "/#organization", name: "Aroido", url: SITE_URL + "/" } },
      { "@type": "FAQPage", "@id": url + "#faq", mainEntity: fq.items.map(([q, a]) => ({ "@type": "Question", name: en(q), acceptedAnswer: { "@type": "Answer", text: en(a) } })) },
    ],
  };

  const desc = esc(en(page.descriptionKey));
  const title = esc(en(page.titleKey));
  const hreflang = PUBLIC_LOCALES.map((l) => '    <link rel="alternate" hreflang="' + l.hreflang + '" href="' + localizeUrl(route, l.code) + '" />').join("\n");
  return `<!doctype html>
<html lang="en-US" data-title-key="${page.titleKey}" data-description-key="${page.descriptionKey}" data-locale="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover" />
    ${boot}
    <title>${title}</title>
    <meta
      id="metaDescription"
      name="description"
      content="${desc}"
    />
    <link rel="canonical" href="${url}" />
${hreflang}
    <link rel="alternate" hreflang="x-default" href="${url}" />
    <meta property="og:type" content="website" />
    <meta property="og:site_name" content="Aroido" />
    <meta property="og:locale" content="en_US" />
    <meta property="og:title" content="${title}" />
    <meta
      property="og:description"
      content="${desc}"
    />
    <meta property="og:url" content="${url}" />
    <meta property="og:image" content="${page.ogImage}" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="${title}" />
    <meta
      name="twitter:description"
      content="${desc}"
    />
    <meta name="twitter:image" content="${page.ogImage}" />
    <meta name="theme-color" content="#171815" />
    <link rel="icon" type="image/png" sizes="32x32" href="/assets/aroido-brand/flame-raster/aroido-flame-favicon-dark-32.png" />
    <link rel="icon" type="image/png" sizes="16x16" href="/assets/aroido-brand/flame-raster/aroido-flame-favicon-dark-16.png" />
    <link rel="apple-touch-icon" sizes="180x180" href="/assets/aroido-brand/flame-raster/aroido-flame-apple-touch-icon-180.png" />
    <script type="application/ld+json">
${JSON.stringify(graph, null, 2)}
    </script>
    ${headAssets}
    <link rel="stylesheet" href="/assets/home/v2/home.css" />
    <link rel="stylesheet" href="/assets/home/v2/app.css" />
    <script src="/assets/home/v2/app.js" defer></script>
  </head>
  <body class="hv2 ap" style="--tint:${page.tint}">
    <a class="skip" href="#main" data-i18n="hv2_nav_skip">${esc(en("hv2_nav_skip"))}</a>
    ${header}
    ${menu}
    <main id="main">
        ${hero}
        ${steps}
        ${modes}
        ${marquee}
        ${info}
        ${faq}
        ${end}
        ${more}
    </main>
    ${footer}
  </body>
</html>
`;
}

function main() {
  const pages = loadAppPages();
  const messages = JSON.parse(fs.readFileSync(MESSAGES_PATH, "utf8"));
  for (const page of pages) {
    for (const [key, byLocale] of Object.entries(page.strings)) {
      for (const locale of PUBLIC_LOCALES) {
        if (typeof byLocale[locale.code] !== "string") throw new Error(page.slug + ": " + key + " has no " + locale.code);
        messages[locale.code][key] = byLocale[locale.code];
      }
    }
  }
  if (!messages.en.aria_breadcrumb) {
    Object.assign(messages.en, { aria_breadcrumb: "Breadcrumb" });
    Object.assign(messages.ko, { aria_breadcrumb: "현재 위치" });
    Object.assign(messages.ja, { aria_breadcrumb: "現在地" });
    Object.assign(messages["zh-Hans"], { aria_breadcrumb: "当前位置" });
    Object.assign(messages["zh-Hant"], { aria_breadcrumb: "目前位置" });
  }
  fs.writeFileSync(MESSAGES_PATH, JSON.stringify(messages, null, 2) + "\n");
  const home = fs.readFileSync(path.join(ROOT, "index.html"), "utf8");
  for (const page of pages) {
    const out = path.join(ROOT, "projects", page.slug, "index.html");
    fs.mkdirSync(path.dirname(out), { recursive: true });
    fs.writeFileSync(out, build(page, messages, home));
    console.log("app page:", path.relative(ROOT, out));
  }
}

if (process.argv[1] === fileURLToPath(import.meta.url)) main();

