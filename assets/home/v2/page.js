/* Aroido content pages: contact form popup and copy buttons. Header, menu and reveal live in app.js. */
(function () {
  "use strict";
  var d = document;
  var locale = d.documentElement.getAttribute("data-locale") || "en";
  var FORM_ID = "RG484l";
  var COPIED = { en: "Copied", ko: "복사됨", ja: "コピーしました", "zh-Hans": "已复制", "zh-Hant": "已複製" };
  var FAILED = { en: "Copy failed", ko: "복사 실패", ja: "コピーに失敗しました", "zh-Hans": "复制失败", "zh-Hant": "複製失敗" };
  function track(name, props) {
    var payload = { page_path: location.pathname, language: locale };
    for (var k in props) payload[k] = props[k];
    if (Array.isArray(window.dataLayer)) window.dataLayer.push(Object.assign({ event: name }, payload));
    if (typeof window.gtag === "function") window.gtag("event", name, payload);
    if (typeof window.va === "function") window.va("event", { name: name, data: payload });
  }
  [].forEach.call(d.querySelectorAll("[data-tally-popup]"), function (node) {
    node.addEventListener("click", function (e) {
      if (!window.Tally || typeof window.Tally.openPopup !== "function") return;
      e.preventDefault();
      var intent = node.getAttribute("data-tally-popup") || "general";
      var source = node.getAttribute("data-tally-source") || node.getAttribute("data-track-label") || "unknown";
      window.Tally.openPopup(FORM_ID, {
        layout: "modal", width: 700, overlay: true,
        hiddenFields: { intent: intent, source: source, pagePath: location.pathname, pageUrl: location.href, language: locale },
        onSubmit: function () { track("contact_form_submit", { intent: intent, source: source }); }
      });
    });
  });
  function copyText(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) return navigator.clipboard.writeText(text).then(function () { return true; }, fallback);
    return Promise.resolve(fallback());
    function fallback() {
      var t = d.createElement("textarea"); t.value = text; t.setAttribute("readonly", ""); t.style.position = "fixed"; t.style.opacity = "0";
      d.body.appendChild(t); t.select(); var ok = false; try { ok = d.execCommand("copy"); } catch (e) {} d.body.removeChild(t); return ok;
    }
  }
  [].forEach.call(d.querySelectorAll("[data-copy-target]"), function (b) {
    var label = b.textContent, timer = 0;
    b.setAttribute("aria-live", "polite");
    b.addEventListener("click", function () {
      var id = b.getAttribute("data-copy-target"), target = d.getElementById(id);
      copyText(target ? target.textContent.trim() : "").then(function (ok) {
        b.textContent = (ok ? COPIED : FAILED)[locale] || (ok ? COPIED : FAILED).en;
        b.setAttribute("data-copy-state", ok ? "success" : "error");
        track("copy_command_result", { status: ok ? "success" : "error", target_id: id });
        clearTimeout(timer);
        timer = setTimeout(function () { b.textContent = label; b.removeAttribute("data-copy-state"); }, 1800);
      });
    });
  });
})();
