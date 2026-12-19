/* Aroido app detail pages: header, menu, language, FAQ, reveal, tilt. */
(function () {
  "use strict";
  var d = document, root = d.documentElement;
  var locale = root.getAttribute("data-locale") || "en";
  var rm = root.classList.contains("rm") || !("IntersectionObserver" in window);
  function $(s, c) { return (c || d).querySelector(s); }
  function $$(s, c) { return [].slice.call((c || d).querySelectorAll(s)); }
  function track(name, props) {
    var payload = { page_path: location.pathname, language: locale };
    for (var k in props) payload[k] = props[k];
    if (Array.isArray(window.dataLayer)) window.dataLayer.push(Object.assign({ event: name }, payload));
    if (typeof window.gtag === "function") window.gtag("event", name, payload);
    if (typeof window.va === "function") window.va("event", { name: name, data: payload });
  }
  if (location.protocol === "https:" && !window.__aroidoVercelAnalyticsInitialized) {
    window.__aroidoVercelAnalyticsInitialized = true;
    window.va = window.va || function () { (window.vaq = window.vaq || []).push(arguments); };
    var vs = d.createElement("script"); vs.defer = true; vs.src = "/_vercel/insights/script.js"; d.head.appendChild(vs);
  }
  $$("[data-track-event]").forEach(function (n) {
    n.addEventListener("click", function () { track(n.getAttribute("data-track-event"), { label: n.getAttribute("data-track-label") || "", target: n.getAttribute("href") || "" }); });
  });
  $$("a[data-lang]").forEach(function (a) {
    if (a.getAttribute("data-lang") === locale) a.setAttribute("aria-current", "true");
    a.addEventListener("click", function () { try { localStorage.setItem("aroido:language", a.getAttribute("data-lang")); } catch (e) {} });
  });
  var menu = $("#menu"), mb = $("#menuBtn"), mc = $("#menuClose"), lb = $("#langBtn"), lp = $("#langPop"), hd = $("#hd");
  function setMenu(o) {
    menu.classList.toggle("open", o); mb.setAttribute("aria-expanded", String(o));
    d.body.style.overflow = o ? "hidden" : "";
    if (o) setTimeout(function () { mc.focus(); }, 50); else mb.focus();
  }
  mb.addEventListener("click", function () { setMenu(true); });
  mc.addEventListener("click", function () { setMenu(false); });
  function setLang(o) { lp.hidden = !o; lb.setAttribute("aria-expanded", String(o)); }
  lb.addEventListener("click", function (e) { e.stopPropagation(); var o = lp.hidden; setLang(o); if (o) { var cur = $('[aria-current="true"]', lp) || $("a", lp); cur && cur.focus(); } });
  d.addEventListener("click", function (e) { if (!lp.hidden && !lp.contains(e.target)) setLang(false); });
  d.addEventListener("keydown", function (e) {
    if (e.key !== "Escape") return;
    if (menu.classList.contains("open")) setMenu(false);
    if (!lp.hidden) { setLang(false); lb.focus(); }
  });
  menu.addEventListener("keydown", function (e) {
    if (e.key !== "Tab" || !menu.classList.contains("open")) return;
    var f = $$("a,button", menu), first = f[0], last = f[f.length - 1];
    if (e.shiftKey && d.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && d.activeElement === last) { e.preventDefault(); first.focus(); }
  });
  $$(".q button").forEach(function (b) {
    b.addEventListener("click", function () { var q = b.closest(".q"), o = q.getAttribute("data-open") !== "true"; q.setAttribute("data-open", String(o)); b.setAttribute("aria-expanded", String(o)); });
  });
  // Header: light text over dark sections, dark text over light ones; hides while scrolling down.
  var darks = $$(".ap-hero,.ap-sec.dark,.ft,.page-hero,.article-hero,.dark-band"), lastY = scrollY;
  function onScroll() {
    var y = scrollY, dy = y - lastY; lastY = y;
    hd.classList.toggle("is-solid", y > 20);
    var dark = darks.some(function (el) { var r = el.getBoundingClientRect(); return r.top <= 36 && r.bottom > 36; });
    hd.classList.toggle("is-light", !dark);
    if (Math.abs(dy) > 4 && !menu.classList.contains("open")) hd.classList.toggle("is-hidden", dy > 0 && y > 400);
  }
  addEventListener("scroll", onScroll, { passive: true }); onScroll();
  // Reveal on scroll. Elements start visible and only hide when below the fold with JS running.
  if (!rm) {
    var rvs = $$(".rv");
    rvs.forEach(function (el) { if (el.getBoundingClientRect().top > innerHeight * 0.92) el.classList.add("pre"); });
    var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.remove("pre"); io.unobserve(e.target); } }); }, { rootMargin: "0px 0px -8% 0px" });
    rvs.forEach(function (el) { io.observe(el); });
  }
  // Hero phone follows the pointer a little on desktop.
  var phone = $(".ap-stage .ap-phone,.ap-stage .ap-mac,.ap-stage .ap-art");
  if (phone && !rm && matchMedia("(hover:hover) and (pointer:fine)").matches) {
    var mx = 0, my = 0, cx = 0, cy = 0, raf = 0;
    addEventListener("pointermove", function (e) { mx = e.clientX / innerWidth - 0.5; my = e.clientY / innerHeight - 0.5; if (!raf) raf = requestAnimationFrame(tick); }, { passive: true });
    function tick() {
      cx += (mx - cx) * 0.1; cy += (my - cy) * 0.1;
      phone.style.setProperty("--ry", (-10 + cx * 18).toFixed(2) + "deg");
      phone.style.setProperty("--rx", (4 - cy * 10).toFixed(2) + "deg");
      raf = Math.abs(mx - cx) + Math.abs(my - cy) > 0.002 ? requestAnimationFrame(tick) : 0;
    }
  }
  // Videos play only while on screen.
  var vids = $$("video[autoplay]");
  if ("IntersectionObserver" in window) {
    var vo = new IntersectionObserver(function (es) { es.forEach(function (e) { var v = e.target; if (e.isIntersecting && !rm) { var p = v.play(); if (p && p.catch) p.catch(function () {}); } else v.pause(); }); });
    vids.forEach(function (v) { if (rm) v.pause(); vo.observe(v); });
  }
})();

