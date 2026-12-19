(() => {
  "use strict";

  const DEFAULT_LANGUAGE = "en";
  const LANGUAGE_KEY = "aroido:language";
  const DEBUG_LANGUAGE_KEY = "aroido:debug-language";
  const DEBUG_LANGUAGE_QUERY_KEY = "debug_lang";
  const THEME_MODE_KEY = "aroido:theme-mode";
  const DEFAULT_THEME_MODE = "auto";
  const SUPPORTED_THEME_MODES = ["auto", "light", "dark"];
  const SUPPORTED_LANGUAGES = ["en", "ko", "ja", "zh-Hans", "zh-Hant"];
  const LOCALE_METADATA = {
    en: {
      prefix: "",
      pathSegment: "",
      htmlLang: "en-US",
      ogLocale: "en_US",
      mediaKey: "en",
    },
    ko: {
      prefix: "/ko",
      pathSegment: "ko",
      htmlLang: "ko-KR",
      ogLocale: "ko_KR",
      mediaKey: "ko",
    },
    ja: {
      prefix: "/ja",
      pathSegment: "ja",
      htmlLang: "ja-JP",
      ogLocale: "ja_JP",
      mediaKey: "ja",
    },
    "zh-Hans": {
      prefix: "/zh-hans",
      pathSegment: "zh-hans",
      htmlLang: "zh-Hans",
      ogLocale: "zh_CN",
      mediaKey: "zh-hans",
    },
    "zh-Hant": {
      prefix: "/zh-hant",
      pathSegment: "zh-hant",
      htmlLang: "zh-Hant",
      ogLocale: "zh_TW",
      mediaKey: "zh-hant",
    },
  };
  const PATH_SEGMENT_TO_LANGUAGE = SUPPORTED_LANGUAGES.reduce((segments, language) => {
    const segment = LOCALE_METADATA[language]?.pathSegment;
    if (segment) {
      segments[segment] = language;
    }
    return segments;
  }, {});
  const COMMUNITY_RELEASE_PERMALINK = "https://github.com/aroido/vibesmith/releases";
  const COMMUNITY_RELEASE_API_URL =
    "https://api.github.com/repos/aroido/vibesmith/releases?per_page=10";
  const COMMUNITY_ARCHIVE_URL = COMMUNITY_RELEASE_PERMALINK;
  const COMMUNITY_REPOSITORY_URL = "https://github.com/aroido/vibesmith";
  const COMMUNITY_LINK_CACHE_KEY = "aroido:release-links:v2";
  const COMMUNITY_LINK_CACHE_TTL_MS = 30 * 60 * 1000;
  const COPY_FEEDBACK_DURATION_MS = 1800;
  const TALLY_POPUP_FORM_ID = "RG484l";
  const VERCEL_ANALYTICS_SCRIPT_PATH = "/_vercel/insights/script.js";

  const fallbackTranslations = {
    en: {
      page_title: "Aroido | iPhone Apps, Mac Tools, and Web Games from Seoul",
      meta_description:
        "Aroido is a two-person product studio in Seoul. We make Hobocode, Photo Arrival, and Mongle Picture Diary for iPhone, VibeSmith, LayoutRecall, and Tokenmon for Mac, and browser games like Kkochi Pocha.",
      home_seo_title: "Aroido | iPhone Apps, Mac Tools, and Web Games from Seoul",
      home_meta_description:
        "Aroido is a two-person product studio in Seoul. We make Hobocode, Photo Arrival, and Mongle Picture Diary for iPhone, VibeSmith, LayoutRecall, and Tokenmon for Mac, and browser games like Kkochi Pocha.",
      projects_seo_title: "Aroido Products | iPhone Apps, Mac Tools, and Web Games",
      projects_meta_description:
        "All Aroido products in one place: Hobocode, Photo Arrival, Mongle Picture Diary, and Ttokeotne for iPhone; VibeSmith, LayoutRecall, and Tokenmon for Mac; Kkochi Pocha, Snow Village, and Gyebo on the web.",
      vibe_seo_title: "VibeSmith | Audit AI Coding Repo Drift Before It Spreads",
      vibe_meta_description:
        "VibeSmith helps multi-repo AI teams audit active components, hidden dependencies, context waste, and setup drift across Cursor and Claude Code workflows.",
      team_seo_title: "Aroido Team | Two Builders in Seoul",
      team_meta_description:
        "Meet Kkachi and Bigcat, the two builders behind Aroido in Seoul, and how we make iPhone apps, Mac tools, and web games.",
      contact_seo_title: "Contact Aroido | Product Questions, Bug Reports, and Collaboration",
      contact_meta_description:
        "Contact Aroido about our iPhone apps, Mac tools, web games, or collaboration. Use the shared form, or email a builder directly if the form does not work for you.",
      layout_seo_title: "LayoutRecall | Restore Scrambled macOS Monitor Layouts",
      layout_meta_description:
        "LayoutRecall is the macOS menu bar app for restoring saved monitor layouts after sleep, wake, or dock reconnect sends them back wrong.",
      tokenmon_seo_title: "Tokenmon | AI Coding Collection in the Mac Menu Bar",
      tokenmon_meta_description:
        "Tokenmon is a local-first macOS menu bar app that turns Claude Code and Codex usage into passive encounters, automatic results, and local Dex progress.",
      hello_alert: "Aroido readiness check is complete.",
      nav_blog: "Blog",
      theme_auto: "Auto",
      theme_light: "Light",
      theme_dark: "Dark",
      blog_eyebrow: "Journal",
      blog_listing_title: "Writing from the build loop.",
      blog_listing_description:
        "Product notes, release thinking, and operating decisions from Aroido.",
      blog_archive_label: "Archive",
      blog_read_more: "Read article",
      blog_pagination_prev: "Previous",
      blog_pagination_next: "Next",
      blog_footer_title: "Need product context before you read deeper?",
      blog_footer_description:
        "Start with the current public product page, then come back here for the reasoning and release notes behind the work.",
      blog_footer_primary: "See VibeSmith",
      blog_footer_secondary: "Contact Aroido",
      blog_recent_label: "Recent posts",
      blog_post_label: "Blog post",
      blog_back_to_blog: "Back to blog",
      blog_article_nav_prev: "Previous article",
      blog_article_nav_next: "Next article",
      blog_posts_empty: "No posts published yet.",
      hobocode_name: "Hobocode",
      hobocode_public_landing_link: "Explore Hobocode",
      hobocode_public_support_link: "Hobocode support",
      hobocode_public_privacy_link: "Hobocode privacy policy",
      hobocode_discovery_eyebrow: "Hobocode for iPhone",
      hobocode_discovery_status: "Available now",
      hobocode_discovery_tagline: "Notes that bring you back to a place.",
      hobocode_discovery_description: "Save a note with a place and photos, then find the details again on the map when you return. Hobocode is a location-based notes app for the things you want to remember where they happened.",
      hobocode_discovery_platform: "For iPhone · iOS 18 or later",
      hobocode_discovery_languages: "App languages: Korean, English, and Japanese. Chinese is not supported.",
      hobocode_discovery_release: "Available to download on the App Store.",
      hobocode_discovery_download: "Download on the App Store",
    },
    ko: {
      page_title: "Aroido | 서울의 2인 스튜디오가 만드는 iPhone 앱, Mac 도구, 웹 게임",
      meta_description:
        "Aroido는 서울의 2인 제품 스튜디오입니다. iPhone 앱 호보코드·사진도착·몽글그림일기, Mac 도구 VibeSmith·LayoutRecall·Tokenmon, 브라우저 게임 꼬치 포차 등을 만듭니다.",
      home_seo_title: "Aroido | 서울의 2인 스튜디오가 만드는 iPhone 앱, Mac 도구, 웹 게임",
      home_meta_description:
        "Aroido는 서울의 2인 제품 스튜디오입니다. iPhone 앱 호보코드·사진도착·몽글그림일기, Mac 도구 VibeSmith·LayoutRecall·Tokenmon, 브라우저 게임 꼬치 포차 등을 만듭니다.",
      projects_seo_title: "Aroido 제품 | iPhone 앱, Mac 도구, 웹 게임",
      projects_meta_description:
        "Aroido의 모든 제품을 한곳에서 봅니다. iPhone 앱 호보코드·사진도착·몽글그림일기·또컸네, Mac 도구 VibeSmith·LayoutRecall·Tokenmon, 웹 게임 꼬치 포차·눈 오는 마을·유행계보.",
      vibe_seo_title: "VibeSmith | AI 코딩 레포 드리프트를 번지기 전에 진단",
      vibe_meta_description:
        "VibeSmith는 멀티 레포 AI 팀이 Cursor·Claude Code 워크플로우에서 활성 컴포넌트, 숨은 종속성, 컨텍스트 낭비, 세팅 드리프트를 진단하도록 돕습니다.",
      team_seo_title: "Aroido 팀 | 서울의 두 빌더",
      team_meta_description:
        "서울에서 Aroido를 만드는 두 빌더 Kkachi와 Bigcat, 그리고 iPhone 앱·Mac 도구·웹 게임을 만드는 방식을 소개합니다.",
      contact_seo_title: "Aroido 문의 | 제품 질문, 버그 제보, 협업",
      contact_meta_description:
        "Aroido의 iPhone 앱, Mac 도구, 웹 게임, 협업에 대해 문의하세요. 공용 폼을 쓰고, 폼이 어려우면 메일로 직접 보내면 됩니다.",
      layout_seo_title: "LayoutRecall | 흐트러진 macOS 모니터 레이아웃 복구",
      layout_meta_description:
        "LayoutRecall은 슬립, 웨이크, 도크 재연결 뒤에 잘못 돌아온 저장된 모니터 레이아웃을 복구하는 macOS 메뉴바 앱입니다.",
      tokenmon_seo_title: "Tokenmon | Mac 메뉴 막대의 AI 코딩 수집 루프",
      tokenmon_meta_description:
        "Tokenmon은 Claude Code와 Codex 사용을 패시브 조우, 자동 결과, 로컬 Dex 진행으로 바꿔주는 로컬 우선 macOS 메뉴 막대 앱입니다.",
      hello_alert: "Aroido 준비 상태 점검이 완료되었습니다.",
      nav_blog: "블로그",
      theme_auto: "시스템",
      theme_light: "라이트",
      theme_dark: "다크",
      blog_eyebrow: "저널",
      blog_listing_title: "빌드 루프에서 남기는 글.",
      blog_listing_description: "Aroido의 제품 메모, 릴리즈 판단, 운영 결정을 정리합니다.",
      blog_archive_label: "아카이브",
      blog_read_more: "글 읽기",
      blog_pagination_prev: "이전",
      blog_pagination_next: "다음",
      blog_footer_title: "더 읽기 전에 제품 맥락이 필요하신가요?",
      blog_footer_description:
        "현재 공개 제품 페이지부터 확인한 뒤, 다시 돌아와 작업 배경과 릴리즈 판단을 읽을 수 있습니다.",
      blog_footer_primary: "VibeSmith 보기",
      blog_footer_secondary: "Aroido 문의",
      blog_recent_label: "최근 글",
      blog_post_label: "블로그 글",
      blog_back_to_blog: "블로그로 돌아가기",
      blog_article_nav_prev: "이전 글",
      blog_article_nav_next: "다음 글",
      blog_posts_empty: "아직 공개된 글이 없습니다.",
      hobocode_name: "호보코드",
      hobocode_public_landing_link: "호보코드 알아보기",
      hobocode_public_support_link: "호보코드 지원",
      hobocode_public_privacy_link: "호보코드 개인정보 처리방침",
      hobocode_discovery_eyebrow: "iPhone을 위한 호보코드",
      hobocode_discovery_status: "출시됨",
      hobocode_discovery_tagline: "장소와 함께 기억하는 메모.",
      hobocode_discovery_description: "메모에 장소와 사진을 함께 저장하고, 다시 방문할 때 지도에서 그때의 기록을 찾아보세요. Hobocode는 어디에서 있었는지까지 기억하고 싶은 순간을 위한 위치 기반 메모 앱입니다.",
      hobocode_discovery_platform: "iPhone용 · iOS 18 이상",
      hobocode_discovery_languages: "앱 지원 언어: 한국어, 영어, 일본어. 중국어는 지원하지 않습니다.",
      hobocode_discovery_release: "App Store에서 다운로드할 수 있습니다.",
      hobocode_discovery_download: "App Store에서 다운로드",
    },
  };

  applyHomeSpotVariant(resolveInitialLanguage());

  // Mirrors applyHomeSpotVariants in scripts/generate-localized-pages.mjs for the root page,
  // which picks its language in the browser. Runs before translatable nodes are collected.
  function applyHomeSpotVariant(language) {
    document.querySelectorAll("template[data-home-spot-locales]").forEach((template) => {
      const locales = (template.getAttribute("data-home-spot-locales") || "").split(/\s+/);
      const defaultVariant = template.parentElement?.querySelector("[data-home-spot-default]");
      if (!locales.includes(language) || !defaultVariant) {
        return;
      }
      defaultVariant.replaceWith(template.content.cloneNode(true));
      template.remove();
    });
  }

  const dom = {
    metaDescription: document.getElementById("metaDescription"),
    ogTitle: document.querySelector('meta[property="og:title"]'),
    ogDescription: document.querySelector('meta[property="og:description"]'),
    ogLocale: document.querySelector('meta[property="og:locale"]'),
    twitterTitle: document.querySelector('meta[name="twitter:title"]'),
    twitterDescription: document.querySelector('meta[name="twitter:description"]'),
    themeButtons: Array.from(document.querySelectorAll(".theme-btn")),
    brandMarks: Array.from(document.querySelectorAll(".brand-mark[data-mark-light][data-mark-dark]")),
    langSwitchNodes: Array.from(document.querySelectorAll(".lang-switch")),
    langButtons: Array.from(document.querySelectorAll(".lang-btn")),
    communityLinkNodes: Array.from(document.querySelectorAll("[data-community-link]")),
    communityReleaseUrlNode: document.querySelector("[data-community-release-url]"),
    communityArchiveUrlNode: document.querySelector("[data-community-archive-url]"),
    communityRepositoryUrlNode: document.querySelector("[data-community-repository-url]"),
    communityReleaseStatusNode: document.querySelector("[data-community-release-status]"),
    localizedMediaNodes: Array.from(
      document.querySelectorAll("[data-media-src-en], [data-media-src-en-light]")
    ),
    copyCommandButtons: Array.from(document.querySelectorAll("[data-copy-target]")),
    tallyPopupNodes: Array.from(document.querySelectorAll("[data-tally-popup]")),
    trackedNodes: Array.from(document.querySelectorAll("[data-track-event]")),
    voiceTabs: Array.from(document.querySelectorAll("[data-voice-tab]")),
    voicePanels: Array.from(document.querySelectorAll("[data-voice-panel]")),
    revealNodes: Array.from(document.querySelectorAll("[data-reveal]")),
    translatableNodes: Array.from(document.querySelectorAll("[data-i18n]")),
    translatableAriaLabelNodes: Array.from(document.querySelectorAll("[data-i18n-aria-label]")),
    topbar: document.querySelector(".topbar"),
    inPageLinks: Array.from(document.querySelectorAll('a[href^="#"]')).filter((node) => {
      const href = node.getAttribute("href");
      return typeof href === "string" && href.length > 1 && !node.classList.contains("skip-link");
    }),
  };

  const titleKey = document.documentElement.getAttribute("data-title-key") || "page_title";
  const descriptionKey =
    document.documentElement.getAttribute("data-description-key") || "meta_description";

  const state = {
    currentLanguage: DEFAULT_LANGUAGE,
    translations: fallbackTranslations,
    currentThemeMode: DEFAULT_THEME_MODE,
    debugLanguage: null,
    communityReleaseMeta: null,
  };
  const copyFeedbackTimers = new WeakMap();

  function shouldLoadVercelAnalytics() {
    return window.location.protocol === "https:";
  }

  function shouldIgnoreAnalyticsEvent(event) {
    if (!event || typeof event.url !== "string") {
      return false;
    }

    try {
      const url = new URL(event.url, window.location.origin);
      return url.pathname.startsWith("/debug/") || url.searchParams.has(DEBUG_LANGUAGE_QUERY_KEY);
    } catch (_error) {
      return (
        event.url.includes("/debug/") || event.url.includes(`${DEBUG_LANGUAGE_QUERY_KEY}=`)
      );
    }
  }

  function initializeVercelAnalytics() {
    if (!shouldLoadVercelAnalytics()) {
      return;
    }

    if (
      window.__aroidoVercelAnalyticsInitialized ||
      document.querySelector(`script[src="${VERCEL_ANALYTICS_SCRIPT_PATH}"]`)
    ) {
      return;
    }

    window.__aroidoVercelAnalyticsInitialized = true;

    // Load Vercel Analytics only on deployed HTTPS pages.
    window.va =
      typeof window.va === "function"
        ? window.va
        : function analyticsStub() {
            (window.vaq = window.vaq || []).push(arguments);
          };

    // Keep internal debug traffic out of public analytics.
    window.va("beforeSend", (event) => {
      if (shouldIgnoreAnalyticsEvent(event)) {
        return null;
      }

      return event;
    });

    const analyticsScript = document.createElement("script");
    analyticsScript.defer = true;
    analyticsScript.src = VERCEL_ANALYTICS_SCRIPT_PATH;
    document.head.appendChild(analyticsScript);
  }

  function isPlainObject(value) {
    if (!value || typeof value !== "object" || Array.isArray(value)) {
      return false;
    }

    const prototype = Object.getPrototypeOf(value);
    return prototype === Object.prototype || prototype === null;
  }

  function isNonEmptyString(value) {
    return typeof value === "string" && value.length > 0;
  }

  function clearCopyFeedbackTimer(button) {
    const existingTimer = copyFeedbackTimers.get(button);
    if (existingTimer) {
      window.clearTimeout(existingTimer);
      copyFeedbackTimers.delete(button);
    }
  }

  function getCopyButtonDefaultKey(button) {
    const configuredKey =
      button.getAttribute("data-copy-default-key") || button.getAttribute("data-i18n");
    return isNonEmptyString(configuredKey) ? configuredKey : "copy_command";
  }

  function setCopyButtonLabel(button, key, copyState = null) {
    const translationKey = isNonEmptyString(key) ? key : getCopyButtonDefaultKey(button);
    button.setAttribute("data-i18n", translationKey);

    if (copyState) {
      button.setAttribute("data-copy-state", copyState);
    } else {
      button.removeAttribute("data-copy-state");
    }

    const translatedLabel =
      getTranslation(getCurrentLanguage(), translationKey) ||
      getTranslation(DEFAULT_LANGUAGE, translationKey);
    if (isNonEmptyString(translatedLabel)) {
      button.textContent = translatedLabel;
    }
  }

  function scheduleCopyButtonReset(button) {
    clearCopyFeedbackTimer(button);
    const timer = window.setTimeout(() => {
      setCopyButtonLabel(button, getCopyButtonDefaultKey(button));
      copyFeedbackTimers.delete(button);
    }, COPY_FEEDBACK_DURATION_MS);
    copyFeedbackTimers.set(button, timer);
  }

  function getCopyTargetText(targetId) {
    if (!isNonEmptyString(targetId)) {
      return "";
    }

    const targetNode = document.getElementById(targetId);
    if (!targetNode) {
      return "";
    }

    const rawText = targetNode.textContent;
    return isNonEmptyString(rawText) ? rawText.trim() : "";
  }

  function copyTextWithExecCommand(text) {
    if (!isNonEmptyString(text)) {
      return false;
    }

    const helper = document.createElement("textarea");
    helper.value = text;
    helper.setAttribute("readonly", "");
    helper.style.position = "fixed";
    helper.style.top = "-9999px";
    helper.style.left = "-9999px";
    helper.style.opacity = "0";

    document.body.appendChild(helper);
    helper.focus();
    helper.select();

    let isCopied = false;
    try {
      isCopied = document.execCommand("copy");
    } catch (_error) {
      isCopied = false;
    }

    document.body.removeChild(helper);
    return isCopied;
  }

  async function copyTextToClipboard(text) {
    if (!isNonEmptyString(text)) {
      return false;
    }

    if (navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
      try {
        await navigator.clipboard.writeText(text);
        return true;
      } catch (_error) {
        /* Fallback to execCommand for non-secure contexts or denied permissions */
      }
    }

    return copyTextWithExecCommand(text);
  }

  function initializeCopyCommandButtons() {
    if (!Array.isArray(dom.copyCommandButtons) || dom.copyCommandButtons.length === 0) {
      return;
    }

    dom.copyCommandButtons.forEach((button) => {
      const defaultKey = getCopyButtonDefaultKey(button);
      button.setAttribute("data-copy-default-key", defaultKey);
      button.setAttribute("aria-live", "polite");

      button.addEventListener("click", async () => {
        const targetId = button.getAttribute("data-copy-target") || "";
        const content = getCopyTargetText(targetId);
        const wasCopied = await copyTextToClipboard(content);

        if (wasCopied) {
          setCopyButtonLabel(button, "copy_copied", "success");
        } else {
          setCopyButtonLabel(button, "copy_failed", "error");
        }

        trackEvent("copy_command_result", {
          status: wasCopied ? "success" : "error",
          target_id: targetId,
        });
        scheduleCopyButtonReset(button);
      });
    });
  }

  function initializeTallyPopupButtons() {
    if (!Array.isArray(dom.tallyPopupNodes) || dom.tallyPopupNodes.length === 0) {
      return;
    }

    dom.tallyPopupNodes.forEach((node) => {
      node.addEventListener("click", (event) => {
        if (!window.Tally || typeof window.Tally.openPopup !== "function") {
          return;
        }

        event.preventDefault();

        const intent = node.getAttribute("data-tally-popup") || "general";
        const source =
          node.getAttribute("data-tally-source") ||
          node.getAttribute("data-track-label") ||
          "unknown";

        window.Tally.openPopup(TALLY_POPUP_FORM_ID, {
          layout: "modal",
          width: 700,
          overlay: true,
          hiddenFields: {
            intent,
            source,
            pagePath: window.location.pathname,
            pageUrl: window.location.href,
            language: getCurrentLanguage(),
          },
          onSubmit: () => {
            trackEvent("contact_form_submit", { intent, source });
          },
        });
      });
    });
  }

  function normalizeLanguage(value) {
    if (!value || typeof value !== "string") {
      return DEFAULT_LANGUAGE;
    }

    const lower = value.toLowerCase().replace("_", "-");
    if (/^zh-(hant|tw|hk|mo)/.test(lower)) {
      return "zh-Hant";
    }
    if (lower === "zh" || lower.startsWith("zh-hans") || lower.startsWith("zh-cn")) {
      return "zh-Hans";
    }
    if (lower.startsWith("ja")) {
      return "ja";
    }
    if (lower.startsWith("ko")) {
      return "ko";
    }
    if (lower.startsWith("en")) {
      return "en";
    }
    return DEFAULT_LANGUAGE;
  }

  function normalizeDebugLanguage(value) {
    if (!value || typeof value !== "string") {
      return null;
    }

    const lower = value.toLowerCase();
    if (lower.startsWith("ko")) {
      return "ko";
    }

    return null;
  }

  function normalizeThemeMode(value) {
    if (!value || typeof value !== "string") {
      return DEFAULT_THEME_MODE;
    }

    const lower = value.toLowerCase();
    return SUPPORTED_THEME_MODES.includes(lower) ? lower : DEFAULT_THEME_MODE;
  }

  function getSystemTheme() {
    return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  }

  function resolveTheme(themeMode) {
    const nextMode = normalizeThemeMode(themeMode);
    return nextMode === "auto" ? getSystemTheme() : nextMode;
  }

  function getQueryLanguage() {
    try {
      const raw = new URLSearchParams(window.location.search).get("lang");
      if (!raw || typeof raw !== "string") {
        return null;
      }

      const normalized = normalizeLanguage(raw);
      return SUPPORTED_LANGUAGES.includes(normalized) ? normalized : null;
    } catch (_error) {
      return null;
    }
  }

  function getLocaleMetadata(language) {
    return LOCALE_METADATA[normalizeLanguage(language)] || LOCALE_METADATA[DEFAULT_LANGUAGE];
  }

  function getPathLanguage(pathname = window.location.pathname) {
    const firstSegment = pathname.split("/").filter(Boolean)[0]?.toLowerCase() || "";
    return PATH_SEGMENT_TO_LANGUAGE[firstSegment] || null;
  }

  function stripLocalePrefix(pathname) {
    const normalizedPathname = typeof pathname === "string" && pathname ? pathname : "/";
    const segments = normalizedPathname.split("/").filter(Boolean);
    if (segments.length > 0 && PATH_SEGMENT_TO_LANGUAGE[segments[0].toLowerCase()]) {
      const stripped = `/${segments.slice(1).join("/")}`;
      return stripped === "/" ? "/" : `${stripped}/`.replace(/\/+$/, "/");
    }
    return normalizedPathname;
  }

  function localizePath(pathname, language) {
    const metadata = getLocaleMetadata(language);
    const strippedPath = stripLocalePrefix(pathname);
    const pathWithSlash = strippedPath.endsWith("/") ? strippedPath : `${strippedPath}/`;

    if (!metadata.prefix) {
      return pathWithSlash;
    }

    return pathWithSlash === "/" ? `${metadata.prefix}/` : `${metadata.prefix}${pathWithSlash}`;
  }

  function getPreferredHomeLanguage() {
    const storedLanguage = normalizeLanguage(getStoredLanguage());
    if (storedLanguage !== DEFAULT_LANGUAGE) {
      return storedLanguage;
    }

    const browserLanguages = Array.isArray(navigator.languages) && navigator.languages.length > 0
      ? navigator.languages
      : [navigator.language];
    const matchedLanguage = browserLanguages
      .map((language) => normalizeLanguage(language))
      .find((language) => SUPPORTED_LANGUAGES.includes(language));
    return matchedLanguage || DEFAULT_LANGUAGE;
  }

  function resolveInitialLanguage() {
    const pathLanguage = getPathLanguage();
    if (pathLanguage) {
      return pathLanguage;
    }

    if (window.location.pathname === "/" || window.location.pathname === "") {
      return getQueryLanguage() || getPreferredHomeLanguage();
    }

    return DEFAULT_LANGUAGE;
  }

  function getQueryDebugLanguageDirective() {
    try {
      const raw = new URLSearchParams(window.location.search).get(DEBUG_LANGUAGE_QUERY_KEY);
      if (!raw || typeof raw !== "string") {
        return null;
      }

      const lower = raw.toLowerCase();
      if (lower === "off" || lower === "false" || lower === "0") {
        return "off";
      }

      return normalizeDebugLanguage(lower);
    } catch (_error) {
      return null;
    }
  }

  function syncLanguageQuery(language) {
    try {
      const url = new URL(window.location.href);
      if (isDebugLanguageEnabled()) {
        url.searchParams.set("lang", language);
      } else {
        url.searchParams.delete("lang");
      }
      url.searchParams.delete(DEBUG_LANGUAGE_QUERY_KEY);
      const query = url.searchParams.toString();
      const nextUrl = `${url.pathname}${query ? `?${query}` : ""}${url.hash}`;
      window.history.replaceState(null, "", nextUrl);
    } catch (_error) {
      /* Ignore URL write errors in restricted contexts */
    }
  }

  function getStoredLanguage() {
    try {
      return localStorage.getItem(LANGUAGE_KEY);
    } catch (_error) {
      return null;
    }
  }

  function setStoredLanguage(language) {
    try {
      localStorage.setItem(LANGUAGE_KEY, language);
    } catch (_error) {
      /* Ignore storage errors in private mode/restricted contexts */
    }
  }

  function getStoredDebugLanguage() {
    try {
      return sessionStorage.getItem(DEBUG_LANGUAGE_KEY);
    } catch (_error) {
      return null;
    }
  }

  function setStoredDebugLanguage(language) {
    try {
      sessionStorage.setItem(DEBUG_LANGUAGE_KEY, language);
    } catch (_error) {
      /* Ignore storage errors in private mode/restricted contexts */
    }
  }

  function clearStoredDebugLanguage() {
    try {
      sessionStorage.removeItem(DEBUG_LANGUAGE_KEY);
    } catch (_error) {
      /* Ignore storage errors in private mode/restricted contexts */
    }
  }

  function getStoredThemeMode() {
    try {
      return localStorage.getItem(THEME_MODE_KEY);
    } catch (_error) {
      return null;
    }
  }

  function setStoredThemeMode(themeMode) {
    try {
      localStorage.setItem(THEME_MODE_KEY, themeMode);
    } catch (_error) {
      /* Ignore storage errors in private mode/restricted contexts */
    }
  }

  function getCachedCommunityLinks() {
    try {
      const raw = localStorage.getItem(COMMUNITY_LINK_CACHE_KEY);
      if (!raw) {
        return null;
      }

      const parsed = JSON.parse(raw);
      if (!isPlainObject(parsed)) {
        return null;
      }

      const releaseUrl = parsed.releaseUrl;
      const packageUrl = parsed.packageUrl;
      const tagName = isNonEmptyString(parsed.tagName) ? parsed.tagName : null;
      const prerelease =
        typeof parsed.prerelease === "boolean" ? parsed.prerelease : null;
      const fetchedAt = Number(parsed.fetchedAt);

      if (!isNonEmptyString(releaseUrl) || !isNonEmptyString(packageUrl)) {
        return null;
      }

      if (!Number.isFinite(fetchedAt)) {
        return null;
      }

      if (Date.now() - fetchedAt > COMMUNITY_LINK_CACHE_TTL_MS) {
        return null;
      }

      return { releaseUrl, packageUrl, tagName, prerelease };
    } catch (_error) {
      return null;
    }
  }

  function setCachedCommunityLinks(releaseUrl, packageUrl, tagName, prerelease) {
    try {
      if (!isNonEmptyString(releaseUrl) || !isNonEmptyString(packageUrl)) {
        return;
      }

      localStorage.setItem(
        COMMUNITY_LINK_CACHE_KEY,
        JSON.stringify({
          releaseUrl,
          packageUrl,
          tagName: isNonEmptyString(tagName) ? tagName : null,
          prerelease: typeof prerelease === "boolean" ? prerelease : null,
          fetchedAt: Date.now(),
        })
      );
    } catch (_error) {
      /* Ignore storage errors in private mode/restricted contexts */
    }
  }

  function setCurrentLanguage(language) {
    state.currentLanguage = normalizeLanguage(language);
  }

  function getCurrentLanguage() {
    return state.currentLanguage;
  }

  function setCommunityReleaseMeta(meta) {
    if (!meta || !isNonEmptyString(meta.tagName)) {
      state.communityReleaseMeta = null;
      return;
    }

    state.communityReleaseMeta = {
      tagName: meta.tagName,
      prerelease: meta.prerelease === true,
    };
  }

  function getCommunityReleaseMeta() {
    return state.communityReleaseMeta;
  }

  function setCurrentThemeMode(themeMode) {
    state.currentThemeMode = normalizeThemeMode(themeMode);
  }

  function getCurrentThemeMode() {
    return state.currentThemeMode;
  }

  function setDebugLanguage(language) {
    state.debugLanguage = normalizeDebugLanguage(language);
  }

  function getDebugLanguage() {
    return state.debugLanguage;
  }

  function isDebugLanguageEnabled() {
    return getDebugLanguage() === "ko";
  }

  function initializeDebugLanguageMode() {
    const debugDirective = getQueryDebugLanguageDirective();
    if (debugDirective === "off") {
      clearStoredDebugLanguage();
    } else if (debugDirective) {
      setStoredDebugLanguage(debugDirective);
    }

    setDebugLanguage(getStoredDebugLanguage());
  }

  function setTranslations(translations) {
    if (!isPlainObject(translations)) {
      return;
    }
    state.translations = translations;
  }

  function getTranslationsState() {
    return state.translations;
  }

  function hasTranslationTable(language) {
    return isValidTranslationTable(getTranslationsState()[normalizeLanguage(language)]);
  }

  function getTranslationsForLanguage(language) {
    const translations = getTranslationsState();
    return translations[language] || {};
  }

  function getLocaleForLanguage(language) {
    return getLocaleMetadata(language).ogLocale;
  }

  function getTranslation(language, key) {
    const languageTable = getTranslationsForLanguage(language);
    const defaultTable = getTranslationsForLanguage(DEFAULT_LANGUAGE);

    if (Object.prototype.hasOwnProperty.call(languageTable, key)) {
      return languageTable[key];
    }

    if (Object.prototype.hasOwnProperty.call(defaultTable, key)) {
      return defaultTable[key];
    }

    return undefined;
  }

  function updateHeadMetadata(language) {
    if (document.documentElement.getAttribute("data-static-meta") === "true") {
      return;
    }
    if (language !== DEFAULT_LANGUAGE && !hasTranslationTable(language)) {
      return;
    }

    const pageTitle = getTranslation(language, titleKey) || getTranslation(language, "page_title");
    if (pageTitle) {
      document.title = pageTitle;
    }

    const metaCopy =
      getTranslation(language, descriptionKey) || getTranslation(language, "meta_description");
    if (dom.metaDescription && metaCopy) {
      dom.metaDescription.setAttribute("content", metaCopy);
    }

    if (dom.ogTitle && pageTitle) {
      dom.ogTitle.setAttribute("content", pageTitle);
    }

    if (dom.twitterTitle && pageTitle) {
      dom.twitterTitle.setAttribute("content", pageTitle);
    }

    if (dom.ogDescription && metaCopy) {
      dom.ogDescription.setAttribute("content", metaCopy);
    }

    if (dom.twitterDescription && metaCopy) {
      dom.twitterDescription.setAttribute("content", metaCopy);
    }

    if (dom.ogLocale) {
      dom.ogLocale.setAttribute("content", getLocaleForLanguage(language));
    }
  }

  function updateTextNodes(language) {
    if (language !== DEFAULT_LANGUAGE && !hasTranslationTable(language)) {
      return;
    }

    dom.translatableNodes.forEach((node) => {
      const key = node.getAttribute("data-i18n");
      if (!key) {
        return;
      }

      const value = getTranslation(language, key);
      // Skip identical text so build-time <wbr> phrase breaks in CJK headings survive.
      if (typeof value === "string" && value.length > 0 && node.textContent !== value) {
        node.textContent = value;
      }
    });
  }

  function formatCommunityReleaseStatus(language, meta) {
    if (!meta || !isNonEmptyString(meta.tagName)) {
      return (
        getTranslation(language, "vibe_download_release_status_fallback") ||
        "Latest public build: GitHub release channel, including prereleases."
      );
    }

    const template = getTranslation(
      language,
      meta.prerelease
        ? "vibe_download_release_status_prerelease"
        : "vibe_download_release_status_release"
    );

    if (isNonEmptyString(template)) {
      return template.replace("{tag}", meta.tagName);
    }

    return meta.prerelease
      ? `Latest public build: ${meta.tagName} prerelease.`
      : `Latest public build: ${meta.tagName}.`;
  }

  function updateCommunityReleaseStatus(meta = getCommunityReleaseMeta()) {
    if (!dom.communityReleaseStatusNode) {
      return;
    }

    dom.communityReleaseStatusNode.textContent = formatCommunityReleaseStatus(
      getCurrentLanguage(),
      meta
    );
  }

  function updateAriaLabelNodes(language) {
    if (language !== DEFAULT_LANGUAGE && !hasTranslationTable(language)) {
      return;
    }

    dom.translatableAriaLabelNodes.forEach((node) => {
      const key = node.getAttribute("data-i18n-aria-label");
      if (!key) {
        return;
      }

      const value = getTranslation(language, key);
      if (isNonEmptyString(value)) {
        node.setAttribute("aria-label", value);
      }
    });
  }

  function updateLanguageButtons(language) {
    dom.langButtons.forEach((button) => {
      const buttonLanguage = button.getAttribute("data-lang");
      const isActive = buttonLanguage === language;
      button.setAttribute("aria-pressed", String(isActive));
      if (isActive) {
        button.setAttribute("aria-current", "true");
        if (dom.headerControlsToggleLabel) {
          dom.headerControlsToggleLabel.textContent = button.textContent.trim();
        }
      } else {
        button.removeAttribute("aria-current");
      }
    });
  }

  // On phones the language and theme switches collapse behind one button so the header stays two rows.
  function initializeHeaderControlsToggle() {
    const controls = dom.topbar ? dom.topbar.querySelector(".header-controls") : null;
    if (!controls || !controls.querySelector(".lang-switch, .theme-switch")) {
      return;
    }

    if (!controls.id) {
      controls.id = "header-controls";
    }

    const toggle = document.createElement("button");
    toggle.type = "button";
    toggle.className = "header-controls-toggle";
    toggle.setAttribute("aria-expanded", "false");
    toggle.setAttribute("aria-controls", controls.id);
    toggle.setAttribute("aria-label", "Language and theme");
    toggle.setAttribute("data-i18n-aria-label", "aria_header_controls_toggle");
    toggle.innerHTML =
      '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" focusable="false">' +
      '<circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="1.8"/>' +
      '<path d="M3 12h18M12 3c2.6 2.6 2.6 15.4 0 18M12 3c-2.6 2.6-2.6 15.4 0 18" fill="none" stroke="currentColor" stroke-width="1.8"/>' +
      '</svg><span class="header-controls-toggle-label"></span>' +
      '<svg class="header-controls-toggle-chevron" viewBox="0 0 24 24" width="14" height="14" aria-hidden="true" focusable="false">' +
      '<path d="M6 9l6 6 6-6" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>' +
      "</svg>";

    dom.topbar.insertBefore(toggle, controls);
    dom.topbar.classList.add("has-controls-toggle");
    dom.translatableAriaLabelNodes.push(toggle);
    dom.headerControlsToggleLabel = toggle.querySelector(".header-controls-toggle-label");

    toggle.addEventListener("click", () => {
      const isOpen = toggle.getAttribute("aria-expanded") !== "true";
      toggle.setAttribute("aria-expanded", String(isOpen));
      dom.topbar.classList.toggle("is-controls-open", isOpen);
    });
  }

  function updateLanguageSwitchLinks() {
    const basePath = stripLocalePrefix(window.location.pathname);
    dom.langButtons.forEach((button) => {
      const buttonLanguage = normalizeLanguage(button.getAttribute("data-lang"));
      const nextPath = localizePath(basePath, buttonLanguage);
      const nextUrl = `${nextPath}${window.location.search}${window.location.hash}`;
      button.setAttribute("href", nextUrl);
    });
  }

  function updateLanguageSwitchVisibility(isVisible) {
    dom.langSwitchNodes.forEach((node) => {
      node.hidden = !isVisible;
      node.setAttribute("aria-hidden", String(!isVisible));
    });
  }

  function updateThemeButtons(themeMode) {
    if (dom.themeButtons.length === 0) {
      return;
    }

    const nextMode = normalizeThemeMode(themeMode);
    dom.themeButtons.forEach((button) => {
      const mode = normalizeThemeMode(button.getAttribute("data-theme-mode"));
      button.setAttribute("aria-pressed", String(mode === nextMode));
    });
  }

  function updateBrandMarks(resolvedTheme) {
    if (!Array.isArray(dom.brandMarks) || dom.brandMarks.length === 0) {
      return;
    }

    dom.brandMarks.forEach((mark) => {
      const nextSource =
        resolvedTheme === "dark"
          ? mark.getAttribute("data-mark-light")
          : mark.getAttribute("data-mark-dark");

      if (nextSource) {
        mark.setAttribute("src", nextSource);
      }
    });
  }

  function setCommunityLink(type, href) {
    dom.communityLinkNodes.forEach((node) => {
      if (node.getAttribute("data-community-link") === type) {
        node.setAttribute("href", href);
      }
    });
  }

  function updateCommunityPathNode(node, href) {
    if (!node || !href) {
      return;
    }

    node.setAttribute("href", href);
    node.textContent = href;
  }

  function applyCommunityLinks(releaseUrl, packageUrl) {
    if (!isNonEmptyString(releaseUrl) || !isNonEmptyString(packageUrl)) {
      return;
    }

    setCommunityLink("release", releaseUrl);
    setCommunityLink("archive", packageUrl);
    setCommunityLink("repository", COMMUNITY_REPOSITORY_URL);

    updateCommunityPathNode(dom.communityReleaseUrlNode, releaseUrl);
    updateCommunityPathNode(dom.communityArchiveUrlNode, packageUrl);
    updateCommunityPathNode(dom.communityRepositoryUrlNode, COMMUNITY_REPOSITORY_URL);
  }

  function initializeCommunityReleaseLinks() {
    if (dom.communityLinkNodes.length === 0) {
      return;
    }

    applyCommunityLinks(COMMUNITY_RELEASE_PERMALINK, COMMUNITY_ARCHIVE_URL);
  }

  function normalizeReleaseUrl(url) {
    if (!isNonEmptyString(url)) {
      return null;
    }

    if (url.startsWith("http://") || url.startsWith("https://")) {
      return url;
    }

    return null;
  }

  function getLatestRelease(payload) {
    if (Array.isArray(payload)) {
      return payload.find((release) => isPlainObject(release) && release.draft !== true) || null;
    }

    return isPlainObject(payload) ? payload : null;
  }

  function getLatestPackageUrl(release) {
    const assets = release?.assets;
    if (!Array.isArray(assets) || assets.length === 0) {
      return null;
    }

    const candidates = assets
      .map((asset) => {
        const name = String(asset?.name || "");
        const url = normalizeReleaseUrl(asset?.browser_download_url);
        return {
          name,
          url,
        };
      })
      .filter((link) => isNonEmptyString(link.url) && isNonEmptyString(link.name));

    const dmg = candidates.find(
      (link) => /\.dmg$/i.test(link.name) && !/blockmap/i.test(link.name)
    );
    if (dmg) {
      return dmg.url;
    }

    const zip = candidates.find(
      (link) =>
        /\.zip$/i.test(link.name) &&
        /vibesmith/i.test(link.name) &&
        !/blockmap/i.test(link.name)
    );
    if (zip) {
      return zip.url;
    }

    const genericZip = candidates.find(
      (link) => /\.zip$/i.test(link.name) && !/blockmap/i.test(link.name)
    );
    return genericZip ? genericZip.url : null;
  }

  function applyLatestCommunityReleaseLinks(payload) {
    const release = getLatestRelease(payload);
    if (!release) {
      return null;
    }

    const releaseUrl = normalizeReleaseUrl(release?.html_url) || COMMUNITY_RELEASE_PERMALINK;
    const packageUrl = getLatestPackageUrl(release) || releaseUrl;
    const tagName = isNonEmptyString(release?.tag_name) ? release.tag_name : null;
    const prerelease = release?.prerelease === true;

    applyCommunityLinks(releaseUrl, packageUrl);
    setCommunityReleaseMeta({ tagName, prerelease });
    updateCommunityReleaseStatus();
    return { releaseUrl, packageUrl, tagName, prerelease };
  }

  async function fetchLatestCommunityReleasePayload() {
    try {
      const response = await fetch(COMMUNITY_RELEASE_API_URL, { cache: "no-store" });
      if (!response.ok) {
        return null;
      }
      const payload = await response.json();
      return Array.isArray(payload) || isPlainObject(payload) ? payload : null;
    } catch (_error) {
      return null;
    }
  }

  async function refreshCommunityReleaseLinks() {
    if (dom.communityLinkNodes.length === 0) {
      return;
    }

    const cached = getCachedCommunityLinks();
    if (cached) {
      applyCommunityLinks(cached.releaseUrl, cached.packageUrl);
      setCommunityReleaseMeta({
        tagName: cached.tagName,
        prerelease: cached.prerelease === true,
      });
      updateCommunityReleaseStatus();
      return;
    }

    const payload = await fetchLatestCommunityReleasePayload();
    if (payload) {
      const latestLinks = applyLatestCommunityReleaseLinks(payload);
      if (latestLinks) {
        setCachedCommunityLinks(
          latestLinks.releaseUrl,
          latestLinks.packageUrl,
          latestLinks.tagName,
          latestLinks.prerelease
        );
      }
    }
  }

  function applyLocalizedMedia(language) {
    if (!Array.isArray(dom.localizedMediaNodes) || dom.localizedMediaNodes.length === 0) {
      return;
    }

    const nextLanguage = normalizeLanguage(language);
    const mediaLanguage = getLocaleMetadata(nextLanguage).mediaKey || DEFAULT_LANGUAGE;
    const resolvedTheme =
      document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light";

    dom.localizedMediaNodes.forEach((node) => {
      const nextSrc =
        node.getAttribute(`data-media-src-${mediaLanguage}-${resolvedTheme}`) ||
        node.getAttribute(`data-media-src-${mediaLanguage}`) ||
        node.getAttribute(`data-media-src-${DEFAULT_LANGUAGE}-${resolvedTheme}`) ||
        node.getAttribute(`data-media-src-${DEFAULT_LANGUAGE}`) ||
        "";
      if (nextSrc && node.getAttribute("src") !== nextSrc) {
        node.setAttribute("src", nextSrc);
      }
    });
  }

  function applyLanguage(language, options = {}) {
    const { updateLinks = true } = options;
    const nextLanguage = normalizeLanguage(language);

    document.documentElement.lang = getLocaleMetadata(nextLanguage).htmlLang;
    document.documentElement.setAttribute("data-locale", nextLanguage);
    updateHeadMetadata(nextLanguage);
    updateTextNodes(nextLanguage);
    updateAriaLabelNodes(nextLanguage);
    updateLanguageButtons(nextLanguage);
    if (updateLinks) {
      updateLanguageSwitchLinks();
    }
    applyLocalizedMedia(nextLanguage);

    setCurrentLanguage(nextLanguage);
    setStoredLanguage(nextLanguage);
  }

  function initializeLanguage() {
    applyLanguage(resolveInitialLanguage());
  }

  function initializeLanguageSwitch() {
    updateLanguageSwitchVisibility(true);
    updateLanguageSwitchLinks();

    dom.langButtons.forEach((button) => {
      button.addEventListener("click", (event) => {
        const nextLanguage = normalizeLanguage(button.getAttribute("data-lang"));
        const targetPath = localizePath(stripLocalePrefix(window.location.pathname), nextLanguage);
        const nextUrl = `${targetPath}${window.location.search}${window.location.hash}`;
        if (button.getAttribute("href") !== nextUrl) {
          button.setAttribute("href", nextUrl);
        }
        setStoredLanguage(nextLanguage);
        trackEvent("language_change", { language: nextLanguage });

        if (targetPath === window.location.pathname) {
          event.preventDefault();
          applyLanguage(nextLanguage);
        }
      });
    });
  }

  function applyTheme(themeMode, options = {}) {
    const { persist = true } = options;
    const nextMode = normalizeThemeMode(themeMode);
    const resolvedTheme = resolveTheme(nextMode);

    document.documentElement.setAttribute("data-theme-mode", nextMode);
    document.documentElement.setAttribute("data-theme", resolvedTheme);
    setCurrentThemeMode(nextMode);
    updateThemeButtons(nextMode);
    updateBrandMarks(resolvedTheme);
    applyLocalizedMedia(getCurrentLanguage());

    if (persist) {
      setStoredThemeMode(nextMode);
    }
  }

  function initializeThemeSwitch() {
    if (dom.themeButtons.length > 0) {
      dom.themeButtons.forEach((button) => {
        button.addEventListener("click", () => {
          const nextMode = button.getAttribute("data-theme-mode");
          applyTheme(nextMode);
          trackEvent("theme_mode_change", { theme_mode: normalizeThemeMode(nextMode) });
        });
      });
    }

    const darkMediaQuery = window.matchMedia("(prefers-color-scheme: dark)");
    const syncSystemTheme = () => {
      if (getCurrentThemeMode() === "auto") {
        applyTheme("auto", { persist: false });
      }
    };

    if (typeof darkMediaQuery.addEventListener === "function") {
      darkMediaQuery.addEventListener("change", syncSystemTheme);
    } else if (typeof darkMediaQuery.addListener === "function") {
      darkMediaQuery.addListener(syncSystemTheme);
    }

    const storedThemeMode = getStoredThemeMode();
    applyTheme(storedThemeMode || DEFAULT_THEME_MODE, { persist: false });
  }

  function trackEvent(name, properties = {}) {
    if (!name || typeof name !== "string") {
      return;
    }

    const payload = {
      page_path: window.location.pathname,
      language: getCurrentLanguage(),
      theme_mode: getCurrentThemeMode(),
      theme: document.documentElement.getAttribute("data-theme") || "light",
      ...properties,
    };

    if (Array.isArray(window.dataLayer)) {
      window.dataLayer.push({ event: name, ...payload });
    }

    if (typeof window.gtag === "function") {
      window.gtag("event", name, payload);
    }

    if (typeof window.va === "function") {
      window.va("event", { name, data: payload });
    }
  }

  function initializeTrackedEvents() {
    if (dom.trackedNodes.length === 0) {
      return;
    }

    dom.trackedNodes.forEach((node) => {
      node.addEventListener("click", () => {
        const eventName = node.getAttribute("data-track-event");
        if (!eventName) {
          return;
        }

        trackEvent(eventName, {
          label: node.getAttribute("data-track-label") || "",
          target: node.getAttribute("href") || node.id || node.tagName.toLowerCase(),
        });
      });
    });
  }

  function initializeRevealMotion() {
    if (dom.revealNodes.length === 0) {
      return;
    }

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion || typeof IntersectionObserver === "undefined") {
      dom.revealNodes.forEach((node) => node.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.14,
        rootMargin: "0px 0px -10% 0px",
      }
    );

    dom.revealNodes.forEach((node) => observer.observe(node));
  }

  function buildVideoEmbedUrl(videoId, startSeconds) {
    if (!isNonEmptyString(videoId)) {
      return "";
    }

    const params = new URLSearchParams({
      autoplay: "1",
      playsinline: "1",
      rel: "0",
    });

    const parsedStartSeconds = Number.parseInt(startSeconds, 10);
    if (Number.isFinite(parsedStartSeconds) && parsedStartSeconds > 0) {
      params.set("start", String(parsedStartSeconds));
    }

    return `https://www.youtube-nocookie.com/embed/${encodeURIComponent(videoId)}?${params.toString()}`;
  }

  function createVideoEmbedFrame(container, trigger) {
    const videoId = container.getAttribute("data-video-id");
    const videoUrl = buildVideoEmbedUrl(videoId, container.getAttribute("data-video-start"));
    if (!isNonEmptyString(videoUrl)) {
      return null;
    }

    const iframe = document.createElement("iframe");
    iframe.className = "video-embed-frame";
    iframe.src = videoUrl;
    iframe.title = trigger.getAttribute("aria-label") || "Embedded video";
    iframe.loading = "eager";
    iframe.allow =
      "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share";
    iframe.referrerPolicy = "strict-origin-when-cross-origin";
    iframe.setAttribute("allowfullscreen", "");
    return iframe;
  }

  function initializeVideoEmbeds() {
    const containers = Array.from(document.querySelectorAll("[data-video-embed]"));
    if (containers.length === 0) {
      return;
    }

    containers.forEach((container) => {
      const trigger = container.querySelector("[data-video-trigger]");
      if (!(trigger instanceof HTMLButtonElement)) {
        return;
      }

      trigger.addEventListener(
        "click",
        () => {
          const iframe = createVideoEmbedFrame(container, trigger);
          if (!iframe) {
            return;
          }

          container.classList.add("is-active");
          trigger.replaceWith(iframe);
        },
        { once: true }
      );
    });
  }

  function initializeVoicePanels() {
    if (dom.voiceTabs.length === 0 || dom.voicePanels.length === 0) {
      return;
    }

    const panelById = new Map();
    dom.voicePanels.forEach((panel) => {
      const id = panel.getAttribute("data-voice-panel");
      if (id) {
        panelById.set(id, panel);
      }
    });

    const tabs = dom.voiceTabs.filter((tab) => {
      const id = tab.getAttribute("data-voice-tab");
      return typeof id === "string" && panelById.has(id);
    });

    if (tabs.length === 0) {
      return;
    }

    const initialTab =
      tabs.find((tab) => tab.getAttribute("aria-selected") === "true") || tabs[0];
    const initialId = initialTab.getAttribute("data-voice-tab");

    function activateVoicePanel(panelId, shouldFocus = false, shouldTrack = false) {
      tabs.forEach((tab) => {
        const isActive = tab.getAttribute("data-voice-tab") === panelId;
        tab.setAttribute("aria-selected", String(isActive));
        tab.setAttribute("tabindex", isActive ? "0" : "-1");
        tab.classList.toggle("is-active", isActive);
        if (isActive && shouldFocus) {
          tab.focus();
        }
      });

      dom.voicePanels.forEach((panel) => {
        const isActive = panel.getAttribute("data-voice-panel") === panelId;
        panel.classList.toggle("is-active", isActive);
        panel.hidden = !isActive;
      });

      if (shouldTrack) {
        trackEvent("voice_tab_switch", { tab_id: panelId });
      }
    }

    tabs.forEach((tab, index) => {
      tab.addEventListener("click", () => {
        const panelId = tab.getAttribute("data-voice-tab");
        if (panelId) {
          activateVoicePanel(panelId, false, true);
        }
      });

      tab.addEventListener("keydown", (event) => {
        const lastIndex = tabs.length - 1;
        let nextIndex = null;

        if (event.key === "ArrowRight" || event.key === "ArrowDown") {
          nextIndex = index === lastIndex ? 0 : index + 1;
        } else if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
          nextIndex = index === 0 ? lastIndex : index - 1;
        } else if (event.key === "Home") {
          nextIndex = 0;
        } else if (event.key === "End") {
          nextIndex = lastIndex;
        }

        if (nextIndex === null) {
          return;
        }

        event.preventDefault();
        const nextTab = tabs[nextIndex];
        const panelId = nextTab.getAttribute("data-voice-tab");
        if (panelId) {
          activateVoicePanel(panelId, true, true);
        }
      });
    });

    if (initialId) {
      activateVoicePanel(initialId);
    }
  }

  function getAnchorOffset() {
    if (!dom.topbar) {
      return 16;
    }

    const style = window.getComputedStyle(dom.topbar);
    if (style.position !== "sticky" && style.position !== "fixed") {
      return 16;
    }

    const stickyTop = Number.parseFloat(style.top) || 0;
    const height = dom.topbar.getBoundingClientRect().height || 0;
    return Math.ceil(height + stickyTop + 12);
  }

  function getHashTarget(hash) {
    return document.querySelector(hash);
  }

  function scrollToHashTarget(hash, behavior = "smooth") {
    if (!hash || hash === "#") {
      return;
    }

    const target = getHashTarget(hash);
    if (!target) {
      return;
    }

    const targetTop = target.getBoundingClientRect().top + window.scrollY;
    const offsetTop = Math.max(0, targetTop - getAnchorOffset());
    window.scrollTo({ top: offsetTop, behavior });
  }

  function initializeAnchorOffsets() {
    dom.inPageLinks.forEach((link) => {
      link.addEventListener("click", (event) => {
        const hash = link.getAttribute("href");
        if (!hash) {
          return;
        }

        const target = getHashTarget(hash);
        if (!target) {
          return;
        }

        event.preventDefault();
        scrollToHashTarget(hash, "smooth");
        history.replaceState(null, "", hash);
      });
    });

    window.addEventListener("hashchange", () => {
      scrollToHashTarget(window.location.hash, "auto");
    });

    if (window.location.hash) {
      setTimeout(() => {
        scrollToHashTarget(window.location.hash, "auto");
      }, 0);
    }
  }

  function isValidTranslationTable(table) {
    return isPlainObject(table);
  }

  function isValidTranslationsPayload(payload) {
    if (!payload || typeof payload !== "object") {
      return false;
    }

    return SUPPORTED_LANGUAGES.every((language) => isValidTranslationTable(payload[language]));
  }

  async function fetchTranslationsPayload() {
    try {
      const response = await fetch("/i18n/messages.json", { cache: "no-store" });
      if (!response.ok) {
        return null;
      }

      const payload = await response.json();
      return isValidTranslationsPayload(payload) ? payload : null;
    } catch (_error) {
      /* Keep fallback translations when external file cannot be loaded */
      return null;
    }
  }

  async function loadTranslations() {
    const payload = await fetchTranslationsPayload();
    if (payload) {
      setTranslations(payload);
    }
  }

  function reapplyCurrentLanguage() {
    applyLanguage(getCurrentLanguage(), { updateLinks: true });
    updateCommunityReleaseStatus();
  }

  function runSynchronousBootstrap() {
    initializeVercelAnalytics();
    initializeDebugLanguageMode();
    initializeCommunityReleaseLinks();
    initializeThemeSwitch();
    initializeTrackedEvents();
    initializeVideoEmbeds();
    initializeCopyCommandButtons();
    initializeTallyPopupButtons();
    initializeHeaderControlsToggle();
    initializeLanguageSwitch();
    initializeVoicePanels();
    initializeRevealMotion();
    initializeAnchorOffsets();
    initializeLanguage();
  }

  function runAsynchronousBootstrap() {
    loadTranslations().finally(reapplyCurrentLanguage);
    refreshCommunityReleaseLinks();
  }

  function initialize() {
    runSynchronousBootstrap();
    runAsynchronousBootstrap();
  }

  initialize();
})();
