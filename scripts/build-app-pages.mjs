// Builds the English source of each app detail page (projects/<slug>/index.html) from
// scripts/app-pages/<slug>.json and merges its strings into i18n/messages.json.
// Run before scripts/generate-localized-pages.mjs, which writes the other locales.
// --check fails when a generated page or message is out of date.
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
    .map((f) => JSON.parse(fs.readFileSync(path.join(DATA_DIR, f), "utf8")))
    .sort((a, b) => (a.order ?? 99) - (b.order ?? 99));
}

export function appPagePath(page) {
  return "/projects/" + page.slug + "/";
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

// Media with per-locale variants: src points at English, data-media-<attr>-<key> swaps it per locale.
function media(pattern, keys, attr = "src") {
  if (!pattern.includes("{k}")) return " " + attr + '="' + pattern + '"';
  const list = keys || ["en"];
  const base = pattern.replace("{k}", list.includes("en") ? "en" : list[0]);
  const variants = list.filter((k) => k !== "en").map((k) => " data-media-" + attr + "-" + k + '="' + pattern.replace("{k}", k) + '"').join("");
  return " " + attr + '="' + base + '"' + variants;
}

function shot(m, lazy = true) {
  return "<img" + media(m.src, m.keys) + ' alt="" width="' + (m.w || 540) + '" height="' + (m.h || 960) + '"' + (lazy ? ' loading="lazy"' : "") + ">";
}

function frame(m, extraClass = "") {
  const inner = m.video
    ? '<video autoplay muted loop playsinline preload="metadata"' + media(m.poster, m.keys, "poster") + media(m.video, m.keys) + "></video>"
    : shot(m, false);
  if (m.kind === "mac") return '<div class="ap-mac' + extraClass + '"><div class="bar" aria-hidden="true"><i></i><i></i><i></i></div><div class="scr">' + inner + "</div></div>";
  if (m.kind === "plain" || m.kind === "cut") return '<div class="ap-plain' + (m.kind === "cut" ? " cut" : "") + extraClass + '">' + inner + "</div>";
  if (m.kind === "art") return '<div class="ap-art' + extraClass + '">' + inner + "</div>";
  return '<div class="ap-phone' + extraClass + '"' + (m.ar || (m.w && m.h) ? ' style="--ar:' + (m.ar || m.w + "/" + m.h) + '"' : "") + '><div class="scr">' + inner + "</div></div>";
}

function build(page, msg, home) {
  const en = (k) => {
    const v = msg.en[k];
    if (typeof v !== "string") throw new Error(page.slug + ": missing English message " + k);
    return v;
  };
  const t = (k, tag = "span", attrs = "") => "<" + tag + attrs + ' data-i18n="' + k + '">' + esc(en(k)) + "</" + tag + ">";
  const route = appPagePath(page);
  const url = SITE_URL + route;
  const name = en(page.nameKey);
  const pad = (i) => String(i + 1).padStart(2, "0");

  // Shared chrome from the home page, pointed back at the home sections.
  const homeLinks = (s) => s.replace(/href="#(apps|news|studio)"/g, 'href="/#$1"').replace(/href="#top"/g, 'href="/"');
  const langLinks = (s, cls) => s.replace(new RegExp('<a class="' + cls + '" href="[^"]*" hreflang="([^"]+)"', "g"),
    (m, hl) => '<a class="' + cls + '" href="' + localizeUrl(route, PUBLIC_LOCALES.find((l) => l.hreflang === hl).code) + '" hreflang="' + hl + '"');
  const menu = homeLinks(between(home, '<div class="menu" id="menu"', "\n    </div>\n    <main")).replace(/\n    <main$/, "");
  const entries = [...menu.matchAll(/<a class="mapp"[^>]*href="([^"]+)"[^>]*>(<img[^>]*>|<span class="tile[\s\S]*?<\/span>)<span>([\s\S]*?)<\/span><\/a>/g)];
  const own = entries.find((m) => m[3].includes('data-i18n="' + page.nameKey + '"'));
  if (!own) throw new Error(page.slug + ": add the app to the home menu first");
  const icon = (size) => own[2].replace(/width="\d+" height="\d+"/, 'width="' + size + '" height="' + size + '"');
  const pill = '<div class="idx"><a class="ap-pill" href="#top">' + icon(32) + t(page.nameKey) + "</a></div>";
  let header = homeLinks(between(home, '<header class="hd" id="hd">', "</header>"));
  header = header.replace(/<div class="idx">[\s\S]*?<\/a><\/div>/, pill);
  header = langLinks(header, "lp");
  const footer = langLinks(homeLinks(between(home, '<footer class="ft">', "</footer>")), "fl-lang");
  const boot = between(home, "<script>(function(d,l){", "</script>");
  const headAssets = between(home, '<link rel="stylesheet" href="https://fonts.googleapis.com', 'crossorigin="anonymous"></script>');

  const h = page.hero;
  const play = page.play;
  const playAttrs = (label) => (play.attrs ? " " + play.attrs : "") + ' data-track-event="product_card_click" data-track-label="' + label + '"';
  const primary = play.url
    ? '<a class="btn primary on-dark" href="' + play.url + '"' + playAttrs("app_page_" + page.app) + ">" + t(play.labelKey) + ' <span class="arr">' + ARROW + "</span></a>"
    : '<span class="btn soon">' + t(play.labelKey) + "</span>";
  const second = h.secondary ? '<a class="btn line" href="' + h.secondary.href + '">' + t(h.secondary.labelKey) + "</a>" : "";
  const chips = (h.chips || []).map((k, i) => '<span class="ap-chip c' + i + '" aria-hidden="true"><i>' + pad(i) + "</i>" + t(k) + "</span>").join("");
  const hero = [
    '<section class="ap-hero" id="top" aria-labelledby="apTitle">',
    '<span class="ap-glow g1" aria-hidden="true"></span><span class="ap-glow g2" aria-hidden="true"></span>',
    '<div class="wrap' + (h.media.kind === "mac" ? " wide" : "") + '"><div>',
    '<nav aria-label="Breadcrumb" data-i18n-aria-label="aria_breadcrumb"><ol class="crumbs in" style="--i:0"><li><a href="/">Aroido</a></li><li><a href="/#apps" data-i18n="hv2_nav_apps">' + esc(en("hv2_nav_apps")) + '</a></li><li aria-current="page">' + t(page.nameKey) + "</li></ol></nav>",
    '<div class="ap-id in" style="--i:1">' + icon(60) + t(h.kickerKey, "p") + "</div>",
    t(page.nameKey, "h1", ' class="ap-h1 phr in" id="apTitle" style="--i:2"'),
    t(h.leadKey, "p", ' class="ap-lead phr in" style="--i:3"'),
    t(h.descKey, "p", ' class="ap-desc in" style="--i:4"'),
    '<div class="ap-ctas in" style="--i:5">' + primary + second + "</div>",
    '<ul class="facts in" style="--i:6">' + h.facts.map((k) => t(k, "li")).join("") + "</ul>",
    "</div>",
    '<div class="ap-stage ' + (h.media.kind || "phone") + '">' + chips + frame(h.media) + "</div>",
    "</div></section>",
  ].join("\n        ");

  const sectionHead = (s, id) => t(s.kickerKey, "p", ' class="kicker"') + t(s.titleKey, "h2", ' class="h2 phr rv" id="' + id + '"') + (s.subKey ? t(s.subKey, "p", ' class="ap-sub rv"') : "");
  const pic = (m, cls = "pic") => '<div class="' + cls + (m.kind === "mac" ? " wide" : "") + '">' + shot(m) + "</div>";

  const st = page.steps;
  const steps = st ? [
    '<section class="ap-sec" id="' + (st.id || "how") + '" aria-labelledby="stepsTitle"><div class="wrap">',
    sectionHead(st, "stepsTitle"),
    '<ol class="steps" style="--n:' + st.items.length + '">' + st.items.map((it, i) => '<li class="step rv' + (it.media ? " has-pic" : it.gesture ? "" : " txt-only") + '" style="transition-delay:' + i * 70 + 'ms">' +
      (it.gesture ? '<div class="gest ' + it.gesture + '" aria-hidden="true"><span class="f"></span>' + (it.gesture === "hold" ? '<span class="bar"></span>' : "") + "</div>" : it.media ? pic(it.media) : "") +
      "<div><h3><i>" + pad(i) + "</i>" + t(it.t) + "</h3>" + t(it.b, "p") + "</div></li>").join("") + "</ol>",
    st.shots ? '<div class="shots">' + st.shots.map((s, i) => '<figure class="shot rv" style="transition-delay:' + i * 90 + 'ms">' + frame({ ...s, kind: s.kind || "phone" }) + t(s.caption, "figcaption") + "</figure>").join("") + "</div>" : "",
    "</div></section>",
  ].join("\n        ") : "";

  const mo = page.modes;
  const modes = mo ? [
    '<section class="ap-sec dark" id="' + (mo.id || "features") + '" aria-labelledby="modesTitle"><div class="wrap">',
    sectionHead(mo, "modesTitle"),
    '<div class="modes" style="--n:' + (mo.items.length <= 4 ? mo.items.length : 3) + '">' + mo.items.map((it, i) => '<article class="mode rv' + (it.media ? "" : " no-pic") + '" style="transition-delay:' + i * 90 + 'ms">' + (it.media ? pic(it.media) : "") + '<div class="txt">' + (it.tag ? t(it.tag, "p", ' class="tag"') : "") + t(it.t, "h3", ' class="phr"') + t(it.b, "p") + "</div></article>").join("") + "</div>",
    "</div></section>",
  ].join("\n        ") : "";

  const mq = page.marquee;
  const half = mq ? Math.ceil(mq.items.length / 2) : 0;
  const row = (items, rev) => '<div class="marq' + (rev ? " rev" : "") + '"><ul>' + items.map(([n, no]) => "<li>" + t(n, "b") + t(no, "small") + "</li>").join("") +
    items.map(([n, no]) => '<li aria-hidden="true">' + t(n, "b") + t(no, "small") + "</li>").join("") + "</ul></div>";
  const marquee = mq ? [
    '<section class="ap-sec" id="' + (mq.id || "more-detail") + '" aria-labelledby="marqTitle"><div class="wrap">',
    sectionHead(mq, "marqTitle"),
    "</div>",
    row(mq.items.slice(0, half), false),
    row(mq.items.slice(half), true),
    "</section>",
  ].join("\n        ") : "";

  const inf = page.info;
  const ins = page.install;
  const install = ins ? [
    '<section class="ap-sec" id="' + (ins.id || "download") + '" aria-labelledby="installTitle"><div class="wrap">',
    sectionHead(ins, "installTitle"),
    '<div class="inst">' + ins.items.map((it, i) => '<article class="inst-card rv" style="transition-delay:' + i * 90 + 'ms"><p class="tag">' + (it.tag ? t(it.tag) : pad(i)) + "</p>" + t(it.t, "h3") + (it.b ? t(it.b, "p") : "") +
      (it.code ? "<pre><code" + (it.codeId ? ' id="' + it.codeId + '"' : "") + ">" + it.code.map(esc).join("\n") + "</code></pre>" : "") +
      (it.link ? '<a class="btn line" href="' + it.link.href + '">' + t(it.link.labelKey) + ' <span class="arr">' + ARROW + "</span></a>" : "") + "</article>").join("") + "</div>",
    ins.noteKey ? '<p class="inst-note"' + (ins.noteAttr ? " " + ins.noteAttr : "") + ' data-i18n="' + ins.noteKey + '">' + esc(en(ins.noteKey)) + "</p>" : "",
    "</div></section>",
  ].join("\n        ") : "";
  const info = [
    '<section class="ap-sec" id="info" aria-labelledby="infoTitle"><div class="wrap glance">',
    "<div>" + t(inf.kickerKey || "app_info_kicker", "p", ' class="kicker"') + t(inf.titleKey || page.nameKey, "h2", ' class="h2 phr rv" id="infoTitle"') + "</div>",
    "<dl>" + inf.rows.map(([label, v]) => "<div>" + t(label, "dt") + (v.key ? t(v.key, "dd") : v.link ? '<dd><a href="' + v.link + '">' + (v.textKey ? t(v.textKey) : esc(v.text)) + "</a></dd>" : "<dd>" + esc(v.text) + "</dd>") + "</div>").join("") + "</dl>",
    "</div></section>",
  ].join("\n        ");

  const fq = page.faq;
  const faq = [
    '<section class="ap-sec" id="faq" aria-labelledby="faqTitle" style="padding-top:0"><div class="wrap faq">',
    '<div><p class="kicker">FAQ</p>' + t(fq.titleKey || "app_faq_title", "h2", ' class="h2 phr rv" id="faqTitle"') + "</div>",
    '<div class="qa">' + fq.items.map(([q, a], i) => '<div class="q" data-open="false"><h3><button type="button" aria-expanded="false" aria-controls="qa' + i + '" id="qb' + i + '">' + t(q) + '<span class="pm" aria-hidden="true"></span></button></h3><div class="qa-body" id="qa' + i + '" role="region" aria-labelledby="qb' + i + '"><div>' + t(a, "p") + "</div></div></div>").join("") + "</div>",
    "</div></section>",
  ].join("\n        ");

  const endBtn = play.url
    ? '<a class="btn rv" href="' + play.url + '"' + playAttrs("app_page_" + page.app + "_end") + ">" + t(play.labelKey) + ' <span class="arr">' + ARROW + "</span></a>"
    : (h.secondary && !h.secondary.href.startsWith("#") ? '<a class="btn rv" href="' + h.secondary.href + '">' + t(h.secondary.labelKey) + ' <span class="arr">' + ARROW + "</span></a>" : "");
  const end = '<section class="ap-end" aria-labelledby="endTitle"><div class="wrap">' + t(page.end.titleKey, "h2", ' class="phr rv" id="endTitle"') + t(page.end.subKey, "p", ' class="rv"') + endBtn + "</div></section>";

  const others = entries.filter((m) => m !== own).map((m) => '<a href="' + m[1] + '">' + m[2] + "<span>" + m[3] + "</span></a>").join("");
  const more = '<section class="ap-sec" id="more" aria-labelledby="moreTitle" style="padding-top:96px"><div class="wrap">' + t("app_more_title", "h2", ' class="h2 phr rv" id="moreTitle"') + '<div class="more">' + others + "</div></div></section>";

  const ld = page.ld;
  const appNode = { "@type": ld.type, "@id": url + "#app", name, alternateName: page.alternateName, url: play.url && /^https?:/.test(play.url) ? play.url : url, mainEntityOfPage: url, description: en(h.descKey), image: page.ogImage };
  for (const [k, v] of Object.entries(ld)) if (k !== "type" && k !== "price") appNode[k] = v;
  if (ld.price !== undefined) appNode.offers = { "@type": "Offer", price: ld.price, priceCurrency: "USD", availability: "https://schema.org/InStock" };
  appNode.publisher = { "@type": "Organization", "@id": SITE_URL + "/#organization", name: "Aroido", url: SITE_URL + "/" };
  const graph = {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "WebPage", "@id": url + "#webpage", url, name: en(page.titleKey), description: en(page.descriptionKey), inLanguage: "en-US", isPartOf: { "@id": SITE_URL + "/#website" }, about: { "@id": url + "#app" }, breadcrumb: { "@id": url + "#breadcrumb" } },
      { "@type": "BreadcrumbList", "@id": url + "#breadcrumb", itemListElement: [
        { "@type": "ListItem", position: 1, name: "Aroido", item: SITE_URL + "/" },
        { "@type": "ListItem", position: 2, name: en("hv2_nav_apps"), item: SITE_URL + "/#apps" },
        { "@type": "ListItem", position: 3, name, item: url }] },
      appNode,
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
        ${install}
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

const SHARED = {
  aria_breadcrumb: { en: "Breadcrumb", ko: "이동 경로", ja: "パンくずリスト", "zh-Hans": "面包屑导航", "zh-Hant": "麵包屑導航" },
  app_info_kicker: { en: "At a glance", ko: "한눈에 보기", ja: "概要", "zh-Hans": "一览", "zh-Hant": "一覽" },
  app_faq_title: { en: "Common questions", ko: "자주 묻는 질문", ja: "よくある質問", "zh-Hans": "常见问题", "zh-Hant": "常見問題" },
  app_l_platform: { en: "Platform", ko: "플랫폼", ja: "対応環境", "zh-Hans": "平台", "zh-Hant": "平台" },
  app_l_price: { en: "Price", ko: "가격", ja: "価格", "zh-Hans": "价格", "zh-Hant": "價格" },
  app_l_langs: { en: "Languages", ko: "언어", ja: "言語", "zh-Hans": "语言", "zh-Hant": "語言" },
  app_l_account: { en: "Account", ko: "계정", ja: "アカウント", "zh-Hans": "账号", "zh-Hant": "帳號" },
  app_l_maker: { en: "Made by", ko: "만든 곳", ja: "開発", "zh-Hans": "开发", "zh-Hant": "開發" },
  app_l_privacy: { en: "Privacy", ko: "개인정보", ja: "プライバシー", "zh-Hans": "隐私", "zh-Hant": "隱私" },
  app_l_support: { en: "Support", ko: "도움말", ja: "サポート", "zh-Hans": "支持", "zh-Hant": "支援" },
  app_l_requires: { en: "Requires", ko: "필요 환경", ja: "動作環境", "zh-Hans": "系统要求", "zh-Hant": "系統需求" },
  app_l_source: { en: "Source code", ko: "소스 코드", ja: "ソースコード", "zh-Hans": "源代码", "zh-Hant": "原始碼" },
  app_l_status: { en: "Status", ko: "상태", ja: "状況", "zh-Hans": "状态", "zh-Hant": "狀態" },
  app_l_store: { en: "Available in", ko: "받을 수 있는 곳", ja: "配信地域", "zh-Hans": "上架地区", "zh-Hant": "上架地區" },
  app_l_link: { en: "Address", ko: "주소", ja: "アドレス", "zh-Hans": "网址", "zh-Hant": "網址" },
  app_maker_v: { en: "Aroido, Seoul", ko: "Aroido, 서울", ja: "Aroido（ソウル）", "zh-Hans": "Aroido（首尔）", "zh-Hant": "Aroido（首爾）" },
  app_free: { en: "Free", ko: "무료", ja: "無料", "zh-Hans": "免费", "zh-Hant": "免費" },
  app_soon: { en: "Coming soon", ko: "출시 준비 중", ja: "公開準備中", "zh-Hans": "即将推出", "zh-Hant": "即將推出" },
  app_install_kicker: { en: "Install", ko: "설치", ja: "インストール", "zh-Hans": "安装", "zh-Hant": "安裝" },
  app_how_kicker: { en: "How it works", ko: "이렇게 써요", ja: "使い方", "zh-Hans": "使用方法", "zh-Hant": "使用方法" },
};

function main() {
  const check = process.argv.includes("--check");
  const pages = loadAppPages();
  const messages = JSON.parse(fs.readFileSync(MESSAGES_PATH, "utf8"));
  const before = JSON.stringify(messages);
  for (const table of [SHARED, ...pages.map((p) => p.strings)]) {
    for (const [key, byLocale] of Object.entries(table)) {
      for (const locale of PUBLIC_LOCALES) {
        if (typeof byLocale[locale.code] !== "string") throw new Error(key + " has no " + locale.code);
        messages[locale.code][key] = byLocale[locale.code];
      }
    }
  }
  const stale = [];
  if (JSON.stringify(messages) !== before) stale.push("i18n/messages.json");
  if (!check) fs.writeFileSync(MESSAGES_PATH, JSON.stringify(messages, null, 2) + "\n");
  const home = fs.readFileSync(path.join(ROOT, "index.html"), "utf8");
  for (const page of pages) {
    const out = path.join(ROOT, "projects", page.slug, "index.html");
    const html = build(page, messages, home);
    if (check) {
      if (!fs.existsSync(out) || fs.readFileSync(out, "utf8") !== html) stale.push(path.relative(ROOT, out));
      continue;
    }
    fs.mkdirSync(path.dirname(out), { recursive: true });
    fs.writeFileSync(out, html);
  }
  if (check) {
    if (stale.length) { console.error("App pages are out of date: " + stale.join(", ") + "\nRun node scripts/build-app-pages.mjs"); process.exit(1); }
    console.log("App pages are up to date (" + pages.length + ").");
  } else console.log("Built " + pages.length + " app pages.");
}

if (process.argv[1] === fileURLToPath(import.meta.url)) main();

