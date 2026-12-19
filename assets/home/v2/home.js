/* Aroido home v2: motion layer on top of the static, fully rendered page. */
(function () {
  "use strict";
  var d = document, root = d.documentElement;
  var locale = root.getAttribute("data-locale") || "en";
  var rm = root.classList.contains("rm") || !("IntersectionObserver" in window);
  var canHover = window.matchMedia && matchMedia("(hover:hover)").matches;
  var AW_PHOTOS = ["b-home-food", "b-home-walk", "g-coffee-rain", "b-office-sunset", "b-home-smile", "g-han-river-dusk"];
  var AW_TIMES = ["3:36", "6:12", "8:47", "7:05", "9:21", "5:58"];
  var A = "/assets/home/v2/";

  function $(s, c) { return (c || d).querySelector(s); }
  function $$(s, c) { return [].slice.call((c || d).querySelectorAll(s)); }
  function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }
  function play(v) { try { var p = v.play(); if (p && p.catch) p.catch(function () {}); } catch (e) {} }

  /* ---------- analytics ---------- */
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

  /* ---------- language links ---------- */
  $$("a[data-lang]").forEach(function (a) {
    if (a.getAttribute("data-lang") === locale) a.setAttribute("aria-current", "true");
    a.addEventListener("click", function () {
      try { localStorage.setItem("aroido:language", a.getAttribute("data-lang")); } catch (e) {}
      track("language_change", { language: a.getAttribute("data-lang") });
    });
  });

  /* ---------- order (Korean home leads with Photo Arrival) ---------- */
  var reel = $("#reel"), track_ = $("#track"), info = $("#info"), rail = $("#rail"), idxIconsWrap = $(".idx-icons");
  var order = $$(".dev", track_).map(function (el) { return el.getAttribute("data-app"); });
  if (locale === "ko" && reel && reel.getAttribute("data-order-ko")) {
    order = reel.getAttribute("data-order-ko").split(" ");
    [[track_, ".dev", null], [info, ".app-card", null], [idxIconsWrap, "[data-app]", null], [rail, "button[data-app]", $("#railAll")]].forEach(function (x) {
      if (!x[0]) return;
      var map = {};
      $$(x[1], x[0]).forEach(function (el) { map[el.getAttribute("data-app")] = el; });
      order.forEach(function (k) { if (map[k]) x[0].insertBefore(map[k], x[2]); });
    });
  }
  var railBtns = $$("button[data-app]", rail);
  railBtns.forEach(function (b, i) { b.textContent = (i < 9 ? "0" : "") + (i + 1); });
  var cards = $$(".app-card", info), devs = $$(".dev", track_), idxIcons = $$("[data-app]", idxIconsWrap);
  var names = cards.map(function (c) { return ($("h3", c) || {}).textContent || ""; });
  var tints = cards.map(function (c) { return c.style.getPropertyValue("--tint"); });

  /* ---------- menu + language popover ---------- */
  var menu = $("#menu"), mb = $("#menuBtn"), mc = $("#menuClose"), lb = $("#langBtn"), lp = $("#langPop");
  function setMenu(o) {
    menu.classList.toggle("open", o); mb.setAttribute("aria-expanded", String(o));
    d.body.style.overflow = o ? "hidden" : "";
    if (o) setTimeout(function () { mc.focus(); }, 50); else mb.focus();
  }
  mb.addEventListener("click", function () { setMenu(true); });
  mc.addEventListener("click", function () { setMenu(false); });
  var railAll = $("#railAll"); if (railAll) railAll.addEventListener("click", function () { setMenu(true); });
  $$("a", menu).forEach(function (a) { a.addEventListener("click", function () { if ((a.getAttribute("href") || "").charAt(0) === "#") setMenu(false); }); });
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
    var f = $$("a,button", menu); var first = f[0], last = f[f.length - 1];
    if (e.shiftKey && d.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && d.activeElement === last) { e.preventDefault(); first.focus(); }
  });

  /* ---------- FAQ ---------- */
  $$(".q button").forEach(function (b) {
    b.addEventListener("click", function () { var q = b.closest(".q"), o = q.getAttribute("data-open") !== "true"; q.setAttribute("data-open", String(o)); b.setAttribute("aria-expanded", String(o)); });
  });

  /* ---------- studio sentence: words light up while scrolling ---------- */
  var say = $("#say"), sayText = $(".say-text", say), hiTpl = $("template[data-say-hi]");
  var words = [];
  if (sayText) {
    var text = sayText.textContent, hi = hiTpl ? hiTpl.content.textContent.trim() : "";
    var hs = hi ? text.indexOf(hi) : -1, he = hs + hi.length, cjk = /^(ja|zh)/.test(locale);
    var parts = cjk ? Array.from(text) : text.split(/(\s+)/), pos = 0, html = "";
    parts.forEach(function (p) {
      var s = pos; pos += p.length;
      if (!p) return;
      if (/^\s+$/.test(p)) { html += p; return; }
      var isHi = hs >= 0 && s < he && pos > hs;
      html += '<span class="w' + (isHi ? " h" : "") + '">' + p.replace(/&/g, "&amp;").replace(/</g, "&lt;") + "</span>";
    });
    sayText.innerHTML = html;
    words = $$(".w", say);
    if (rm) words.forEach(function (w) { w.classList.add(w.classList.contains("h") ? "hi" : "lit"); });
  }
  function sayTick() {
    if (!say) return;
    var r = say.getBoundingClientRect(), pr = clamp((innerHeight * 0.85 - r.top) / (r.height + innerHeight * 0.45), 0, 1), n = Math.round(pr * words.length);
    words.forEach(function (w, i) { var lit = i < n, h = w.classList.contains("h"); w.classList.toggle("lit", lit && !h); w.classList.toggle("hi", lit && h); });
  }

  /* ---------- photo arrival widget + mongle loops ---------- */
  var capTpl = $("template[data-aw-caps]");
  var caps = capTpl ? $$("span", capTpl.content).map(function (s) { return s.textContent; }) : [];
  var stage = $("#stage");
  function inView(el) { var r = el.getBoundingClientRect(); return r.bottom > 0 && r.top < innerHeight; }
  if (!rm) {
    $$("[data-aw]").forEach(function (aw) {
      var n = 0, card = $(".aw-card", aw), isHero = aw.getAttribute("data-aw") === "hero";
      var fromEl = $(".cap small span", aw), from = fromEl ? fromEl.textContent : "";
      setInterval(function () {
        if (d.hidden || !inView(aw)) return;
        n = (n + 1) % AW_PHOTOS.length;
        var img = d.createElement("img"); img.src = A + "img/arrival/" + AW_PHOTOS[n] + ".jpg"; img.alt = "";
        function go() {
          var cap = $(".cap", card);
          img.style.clipPath = "circle(0% at 8% 8%)"; card.insertBefore(img, cap);
          img.animate([{ clipPath: "circle(0% at 8% 8%)" }, { clipPath: "circle(150% at 8% 8%)" }], { duration: 900, easing: "cubic-bezier(.16,1,.3,1)", fill: "forwards" }).onfinish = function () {
            var old = $$("img", card); if (old.length > 1) old[0].remove(); img.style.clipPath = "none";
          };
          var t = $(".cap-t", cap), tm = $("small", cap);
          if (t && caps[n]) t.textContent = caps[n];
          if (tm) tm.innerHTML = "<span>" + from.replace(/</g, "&lt;") + "</span> · " + AW_TIMES[n];
          cap.animate([{ opacity: 0, transform: "translateY(10px)" }, { opacity: 1, transform: "none" }], { duration: 600, delay: 250, easing: "cubic-bezier(.16,1,.3,1)", fill: "backwards" });
          card.animate([{ transform: "scale(1)" }, { transform: "scale(.96)" }, { transform: "scale(1)" }], { duration: 700, easing: "cubic-bezier(.3,1.5,.5,1)" });
        }
        var sender = isHero && stage ? $(".sender", stage) : null;
        if (!sender) { go(); return; }
        var sr = sender.getBoundingClientRect(), cr = card.getBoundingClientRect(), st = stage.getBoundingClientRect();
        var f = d.createElement("div"); f.className = "fly"; f.innerHTML = '<img src="' + img.src + '" alt="">'; stage.appendChild(f);
        var x0 = sr.left - st.left + sr.width * 0.3, y0 = sr.top - st.top + sr.height * 0.35, x1 = cr.left - st.left + cr.width * 0.5 - 43, y1 = cr.top - st.top + cr.height * 0.5 - 57;
        f.animate([
          { opacity: 0, transform: "translate(" + x0 + "px," + y0 + "px) rotate(-12deg) scale(.6)" },
          { opacity: 1, offset: 0.15, transform: "translate(" + x0 + "px," + (y0 - 30) + "px) rotate(-8deg) scale(1)" },
          { opacity: 1, offset: 0.6, transform: "translate(" + (x0 + x1) / 2 + "px," + (Math.min(y0, y1) - 90) + "px) rotate(6deg) scale(1.08)" },
          { opacity: 0, transform: "translate(" + x1 + "px," + y1 + "px) rotate(0deg) scale(.5)" }
        ], { duration: 1300, easing: "cubic-bezier(.45,0,.2,1)" }).onfinish = function () { f.remove(); go(); };
      }, isHero ? 3600 : 3000);
    });
    $$(".mg").forEach(function (mg) {
      var imgs = $$("img", mg), n = 0;
      setInterval(function () {
        if (d.hidden || !inView(mg)) return;
        var a = imgs[n]; n = (n + 1) % imgs.length; var b = imgs[n];
        b.classList.add("on");
        b.animate([{ transform: "translateY(100%)" }, { transform: "none" }], { duration: 800, easing: "cubic-bezier(.16,1,.3,1)" });
        a.animate([{ transform: "none", filter: "brightness(1)" }, { transform: "translateY(-18%) scale(.94)", filter: "brightness(.6)" }], { duration: 800, easing: "cubic-bezier(.16,1,.3,1)" }).onfinish = function () { a.classList.remove("on"); };
      }, 2600);
    });
  }

  /* ---------- hero ---------- */
  var heroVideo = stage ? $(".hero-video", stage) : null;
  if (heroVideo && !rm) { heroVideo.src = heroVideo.getAttribute("data-src"); play(heroVideo); }
  if (!rm && stage) {
    $$(".hero .line>span").forEach(function (el, i) { el.animate([{ transform: "translateY(110%) rotate(4deg)" }, { transform: "none" }], { duration: 1100, delay: 120 + i * 110, easing: "cubic-bezier(.16,1,.3,1)", fill: "backwards" }); });
    $$(".hero .chip,.hero .lead,.hero .ctas,.hero .meta,.hero .studio-line").forEach(function (el, i) { el.animate([{ opacity: 0, transform: "translateY(20px)" }, { opacity: 1, transform: "none" }], { duration: 900, delay: 420 + i * 90, easing: "cubic-bezier(.16,1,.3,1)", fill: "backwards" }); });
    stage.animate([{ opacity: 0, transform: "translateY(60px) scale(.94)" }, { opacity: 1, transform: "none" }], { duration: 1300, delay: 200, easing: "cubic-bezier(.16,1,.3,1)", fill: "backwards" });
    var disc = $(".disc", stage); disc && disc.animate([{ transform: "translate(-50%,-50%) scale(.2)" }, { transform: "translate(-50%,-50%) scale(1)" }], { duration: 1400, delay: 150, easing: "cubic-bezier(.3,1.4,.5,1)", fill: "backwards" });
  }

  /* ---------- reveal ---------- */
  if (!rm) {
    var rvs = $$(".rv");
    rvs.forEach(function (el) { if (el.getBoundingClientRect().top > innerHeight * 0.92) el.classList.add("pre"); });
    var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.remove("pre"); io.unobserve(e.target); } }); }, { rootMargin: "0px 0px -8% 0px" });
    rvs.forEach(function (el) { io.observe(el); });
    var nums = $$(".stat b");
    var cio = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (!e.isIntersecting) return; cio.unobserve(e.target);
        var el = e.target, n = +el.getAttribute("data-n"), t0 = performance.now();
        (function step(t) { var k = clamp((t - t0) / 1400, 0, 1); el.textContent = String(Math.round(n * (1 - Math.pow(1 - k, 4)))); if (k < 1) requestAnimationFrame(step); })(t0);
      });
    }, { threshold: 0.6 });
    nums.forEach(function (n) { cio.observe(n); });
    var ft = $("#ftMark");
    if (ft) { var fio = new IntersectionObserver(function (es) { if (es[0].isIntersecting) { $$("span", ft).forEach(function (sp, i) { sp.animate([{ transform: "translateY(60%) rotate(8deg)", opacity: 0 }, { transform: "none", opacity: 1 }], { duration: 1000, delay: i * 60, easing: "cubic-bezier(.16,1,.3,1)", fill: "backwards" }); }); fio.disconnect(); } }, { threshold: 0.4 }); fio.observe(ft); }
  }

  /* ---------- news peek + magnetic buttons ---------- */
  var peek = $("#peek");
  var pon = false, px = 0, py = 0, pcx = 0, pcy = 0;
  if (!rm && canHover && peek) {
    var pimg = $("img", peek);
    $$("[data-peek]").forEach(function (r) {
      r.addEventListener("pointerenter", function () { pimg.src = r.getAttribute("data-peek"); peek.classList.add("show"); pon = true; });
      r.addEventListener("pointerleave", function () { peek.classList.remove("show"); pon = false; });
    });
    addEventListener("pointermove", function (e) { px = e.clientX + 24; py = e.clientY - 120; }, { passive: true });
    $$(".mag").forEach(function (b) {
      b.addEventListener("pointermove", function (e) { var r = b.getBoundingClientRect(); b.style.transform = "translate(" + ((e.clientX - r.left - r.width / 2) * 0.22).toFixed(1) + "px," + ((e.clientY - r.top - r.height / 2) * 0.3).toFixed(1) + "px)"; });
      b.addEventListener("pointerleave", function () { b.style.transform = ""; });
    });
  }

  /* ---------- ticker: clone for a seamless loop ---------- */
  var tick = $("#tick");
  if (tick) {
    var items = $$(".ticker-item", tick);
    for (var c = 0; c < 3; c++) items.forEach(function (it) { var cl = it.cloneNode(true); cl.removeAttribute("data-i18n"); cl.setAttribute("aria-hidden", "true"); tick.appendChild(cl); });
  }

  /* ---------- shelf (pinned 3D reel) ---------- */
  var hd = $("#hd"), pin = $("#pin"), ghost = $("#ghost"), idxLabel = $("#idxLabel"), idxNum = $("#idxNum"), mbar = $("#mbar"), wm = $("#wm1");
  var kicker = idxLabel ? idxLabel.textContent : "";
  var cur = -1, ps = 0, tickX = 0, tickV = 1, lastY = scrollY, inReelPrev = null;
  var mainPhone = stage ? $(".main", stage) : null, fls = stage ? $$(".fl", stage) : [];
  var mx = 0, my = 0, cx = 0, cy = 0;
  if (!rm && canHover) addEventListener("pointermove", function (e) { mx = e.clientX / innerWidth - 0.5; my = e.clientY / innerHeight - 0.5; }, { passive: true });
  var darkEls = $$(".shelf,.dark,.ft");
  function reelMetrics() { var r = reel.getBoundingClientRect(); return { top: r.top + scrollY, h: reel.offsetHeight }; }
  // The shelf moves sideways: swipe, drag, trackpad, arrow keys, or the numbered rail.
  var target = 0, drag = 0, dragging = false;
  function goTo(i) { target = clamp(i, 0, order.length - 1); drag = 0; }
  function scrollToApp(i) {
    if (rm) { cards[i] && cards[i].scrollIntoView({ block: "center" }); return; }
    goTo(i);
    var r = reel.getBoundingClientRect();
    if (Math.abs(r.top) > 4) scrollTo({ top: r.top + scrollY, behavior: "smooth" });
  }
  railBtns.forEach(function (b, i) { b.addEventListener("click", function () { goTo(i); }); });
  devs.forEach(function (dv, i) { dv.addEventListener("click", function () { if (i !== cur) goTo(i); }); });
  function spacing() { var vw = innerWidth; return vw < 900 ? vw * 0.6 : clamp(vw * 0.3, 300, 440); }
  if (!rm && pin) {
    var prevBtn = d.createElement("button"), nextBtn = d.createElement("button");
    prevBtn.type = nextBtn.type = "button"; prevBtn.className = "rail-step prev"; nextBtn.className = "rail-step next";
    prevBtn.innerHTML = '<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19 12H5M11 6l-6 6 6 6"/></svg>';
    nextBtn.innerHTML = '<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
    rail.insertBefore(prevBtn, rail.firstChild); rail.insertBefore(nextBtn, $("#railAll"));
    prevBtn.addEventListener("click", function () { goTo(Math.round(target) - 1); });
    nextBtn.addEventListener("click", function () { goTo(Math.round(target) + 1); });
    pin.stepButtons = [prevBtn, nextBtn];
    var sx = 0, sy = 0, axis = "";
    pin.addEventListener("touchstart", function (e) { var t = e.touches[0]; sx = t.clientX; sy = t.clientY; axis = ""; }, { passive: true });
    pin.addEventListener("touchmove", function (e) {
      var t = e.touches[0], dx = t.clientX - sx, dy = t.clientY - sy;
      if (!axis && (Math.abs(dx) > 8 || Math.abs(dy) > 8)) axis = Math.abs(dx) > Math.abs(dy) ? "x" : "y";
      if (axis === "x") { dragging = true; drag = clamp(-dx / spacing(), -target - 0.4, order.length - 1 - target + 0.4); }
    }, { passive: true });
    pin.addEventListener("touchend", function (e) {
      if (axis !== "x") return;
      var dx = e.changedTouches[0].clientX - sx, n = Math.round(-dx / spacing());
      if (!n && Math.abs(dx) > 40) n = dx < 0 ? 1 : -1;
      dragging = false; goTo(Math.round(target) + n);
      track("home_shelf_swipe", { label: names[Math.round(target)] });
    }, { passive: true });
    var wheelAcc = 0, wheelLock = 0;
    pin.addEventListener("wheel", function (e) {
      if (Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return;
      e.preventDefault();
      var now = Date.now(); if (now < wheelLock) return;
      wheelAcc += e.deltaX;
      if (Math.abs(wheelAcc) > 50) { goTo(Math.round(target) + (wheelAcc > 0 ? 1 : -1)); wheelAcc = 0; wheelLock = now + 450; }
    }, { passive: false });
    d.addEventListener("keydown", function (e) {
      if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
      var r = pin.getBoundingClientRect(); if (r.top > innerHeight * 0.4 || r.bottom < innerHeight * 0.6) return;
      var tag = (d.activeElement && d.activeElement.tagName) || ""; if (/INPUT|TEXTAREA|SELECT/.test(tag)) return;
      e.preventDefault(); goTo(Math.round(target) + (e.key === "ArrowRight" ? 1 : -1));
    });
  }
  $$('a[href="#apps"]').forEach(function (a) { a.addEventListener("click", function (e) { if (rm) return; e.preventDefault(); scrollToApp(0); }); });

  function setActive(i) {
    if (i === cur) return; cur = i;
    pin.style.setProperty("--tint", tints[i]);
    cards.forEach(function (c, j) { c.classList.toggle("on", j === i); if (j === i) c.removeAttribute("aria-hidden"); else c.setAttribute("aria-hidden", "true"); });
    var name = names[i];
    ghost.innerHTML = Array.from(name).map(function (ch, j) { return '<span style="transition:transform .7s cubic-bezier(.16,1,.3,1) ' + j * 25 + "ms,opacity .5s " + j * 25 + 'ms;transform:translateY(40%);opacity:0">' + (ch === " " ? "&nbsp;" : ch.replace(/&/g, "&amp;").replace(/</g, "&lt;")) + "</span>"; }).join("");
    requestAnimationFrame(function () { requestAnimationFrame(function () { $$("span", ghost).forEach(function (s) { s.style.transform = "none"; s.style.opacity = "1"; }); }); });
    // The bar switches only to an app the visitor actually stopped on, not ones scrolled past.
    if (mbar && mbar.setMbFromShelf) { clearTimeout(mbar._dwell); mbar._dwell = setTimeout(function () { if (cur === i && inReelPrev) mbar.setMbFromShelf(i); }, 1200); }
    if (pin.stepButtons) { pin.stepButtons[0].setAttribute("aria-label", names[Math.max(i - 1, 0)]); pin.stepButtons[1].setAttribute("aria-label", names[Math.min(i + 1, order.length - 1)]); }
    railBtns.forEach(function (b, j) { b.classList.toggle("on", j === i); if (j === i) b.setAttribute("aria-current", "true"); else b.removeAttribute("aria-current"); });
    idxIcons.forEach(function (sp, j) { sp.classList.toggle("on", j === i); });
    idxNum.innerHTML = (i < 9 ? "0" : "") + (i + 1) + "<i>/" + order.length + "</i>";
    if (inReelPrev) idxLabel.textContent = name;
    layoutReel();
    devs.forEach(function (dv, j) {
      var v = $("video", dv); dv.classList.toggle("on", j === i);
      if (!v) return;
      if (Math.abs(j - i) <= 1 && !v.getAttribute("src")) v.src = v.getAttribute("data-src");
      if (j === i) play(v); else v.pause();
    });
  }

  // Fit the device above the active card so they never overlap, whatever the visible height.
  function layoutReel() {
    if (rm || cur < 0) return;
    var card = cards[cur], hdH = hd.offsetHeight || 64, H = pin.clientHeight, gap = innerWidth < 900 ? 76 : 92;
    function room() { return H - gap - card.offsetHeight - hdH - 36; }
    pin.classList.remove("tight", "tighter");
    var a = room();
    if (a < 300) { pin.classList.add("tight"); a = room(); }
    if (a < 220) { pin.classList.add("tighter"); a = room(); }
    a = Math.max(a, 160);
    pin.style.setProperty("--reel-cy", Math.round(hdH + 18 + a / 2) + "px");
    pin.style.setProperty("--reel-pw", Math.round(clamp(a * 0.9 / 2.1667, 74, 230)) + "px");
    pin.style.setProperty("--reel-macw", Math.round(Math.min(540, innerWidth * 0.86, a * 0.9 * 16 / 10.6)) + "px");
  }
  /* ---------- mobile bar: follows the shelf, swipe to switch apps ---------- */
  var mbApps = [], mbIdx = 0;
  if (mbar) {
    mbApps = cards.map(function (c) {
      var k = c.getAttribute("data-app"), m = $('.mapp[href] b[data-i18n="hv2_apps_' + k + '_name"]', menu), entry = m ? m.closest(".mapp") : null;
      var btn = $(".btn.primary", c), ic = entry ? entry.querySelector("img,.tile") : null;
      return { name: names[cards.indexOf(c)], line: entry ? ($("small", entry) || {}).textContent || "" : "", href: btn ? btn.getAttribute("href") : "#", cta: btn ? ($("span[data-i18n]", btn) || btn).textContent.trim() : "", icon: ic ? ic.outerHTML : "" };
    });
    var heroName = ($(".mt b", mbar) || {}).textContent;
    mbIdx = Math.max(0, mbApps.map(function (x) { return x.name; }).indexOf(heroName));
    var dots = d.createElement("span"); dots.className = "mb-dots"; dots.setAttribute("aria-hidden", "true");
    dots.innerHTML = mbApps.map(function () { return "<i></i>"; }).join("");
    mbar.appendChild(dots);
    var mbGo = $(".go", mbar), mbIcon = $(".mb-icon", mbar), mbName = $(".mt b", mbar), mbLine = $(".mt small", mbar);
    var setMb = function (i, dir) {
      i = (i + mbApps.length) % mbApps.length;
      var a = mbApps[i]; if (!a) return;
      var changed = i !== mbIdx; mbIdx = i;
      mbIcon.innerHTML = a.icon; mbName.textContent = a.name; mbLine.textContent = a.line;
      mbGo.textContent = a.cta; mbGo.setAttribute("href", a.href); mbGo.setAttribute("data-track-label", "home_mbar_" + cards[i].getAttribute("data-app"));
      [].forEach.call(dots.children, function (dt, j) { dt.classList.toggle("on", j === i); });
      if (changed && dir && !rm && mbar.animate) mbar.querySelector(".mt").animate([{ opacity: 0, transform: "translateX(" + dir * 24 + "px)" }, { opacity: 1, transform: "none" }], { duration: 320, easing: "cubic-bezier(.16,1,.3,1)" });
    };
    setMb(mbIdx);
    var sx = 0, sy = 0, swiping = false;
    mbar.addEventListener("touchstart", function (e) { var t = e.touches[0]; sx = t.clientX; sy = t.clientY; swiping = true; }, { passive: true });
    mbar.addEventListener("touchend", function (e) {
      if (!swiping) return; swiping = false;
      var t = e.changedTouches[0], dx = t.clientX - sx, dy = t.clientY - sy;
      if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy) * 1.5) { setMb(mbIdx + (dx < 0 ? 1 : -1), dx < 0 ? 1 : -1); track("home_mbar_swipe", { label: mbApps[mbIdx].name }); }
    }, { passive: true });
    mbar.setMbFromShelf = function (i) { setMb(i, i > mbIdx ? 1 : -1); };
  }

  if (!rm && reel) {
    setActive(0);
    addEventListener("resize", function () { cur = -1; });
    (function loop() {
      var y = scrollY, dy = y - lastY; lastY = y;
      hd.classList.toggle("is-solid", y > 20);
      var dark = false; darkEls.forEach(function (el) { var r = el.getBoundingClientRect(); if (r.top <= 36 && r.bottom > 36) dark = true; });
      hd.classList.toggle("is-dark", dark);
      var m = reelMetrics(), inReel = y >= m.top - innerHeight * 0.35 && y <= m.top + m.h - innerHeight * 0.65;
      if (Math.abs(dy) > 4 && !menu.classList.contains("open")) hd.classList.toggle("is-hidden", dy > 0 && y > 400 && !inReel);
      if (inReel !== inReelPrev) { inReelPrev = inReel; hd.classList.toggle("in-reel", inReel); idxNum.hidden = !inReel; if (!inReel) idxLabel.textContent = kicker; else idxLabel.textContent = names[Math.max(cur, 0)]; }
      if (mbar) {
        var heroB = $("#top").getBoundingClientRect().bottom, ftT = $(".ft").getBoundingClientRect().top;
        mbar.classList.toggle("show", heroB < 0 && ftT > innerHeight * 0.85 && !(y >= m.top - innerHeight * 0.5 && y <= m.top + m.h - innerHeight * 0.5));
      }
      var p = target + drag;
      ps += (p - ps) * (dragging ? 0.5 : 0.14); if (Math.abs(p - ps) < 0.0005) ps = p;
      if (pin.stepButtons) { pin.stepButtons[0].disabled = target <= 0; pin.stepButtons[1].disabled = target >= order.length - 1; }
      var vw = innerWidth, sp = vw < 900 ? vw * 0.6 : clamp(vw * 0.3, 300, 440);
      devs.forEach(function (dv, j) {
        var dd = j - ps, ad = Math.abs(dd), isMac = !!$(".mac", dv);
        var x = dd * sp * (isMac && ad > 0.5 ? 1.18 : 1), rz = -Math.min(ad, 3) * 240, ry = clamp(-dd * 32, -62, 62), sc = 1 - Math.min(ad, 2.4) * 0.13, op = ad > 2.4 ? 0 : 1 - ad * 0.3;
        dv.style.transform = "translate(-50%,-50%) translate3d(" + x.toFixed(1) + "px," + (ad * 18).toFixed(1) + "px," + rz.toFixed(1) + "px) rotateY(" + ry.toFixed(2) + "deg) scale(" + sc.toFixed(3) + ")";
        dv.style.opacity = op.toFixed(3); dv.style.zIndex = String(100 - Math.round(ad * 10)); dv.style.visibility = op <= 0 ? "hidden" : "visible";
      });
      ghost.style.transform = "translateY(-50%) translateX(" + (-(ps % 1) * 60).toFixed(1) + "px)";
      setActive(clamp(Math.round(ps), 0, order.length - 1));
      if (mainPhone) {
        cx += (mx - cx) * 0.08; cy += (my - cy) * 0.08;
        mainPhone.style.setProperty("--ry", (-8 + cx * 16).toFixed(2) + "deg"); mainPhone.style.setProperty("--rx", (4 - cy * 10).toFixed(2) + "deg");
        var hs = Math.min(y, 900);
        fls.forEach(function (f) { var dp = +f.getAttribute("data-depth"); f.style.transform = "translate3d(" + (cx * -40 * dp).toFixed(1) + "px," + (cy * -40 * dp - hs * 0.25 * dp).toFixed(1) + "px,0)"; });
      }
      if (tick) {
        var tv = dy > 0 ? 1 : dy < 0 ? -1 : tickV; tickV += (tv - tickV) * 0.08;
        tickX -= tickV * (1 + Math.min(Math.abs(dy), 60) / 12) * 0.9;
        var half = tick.scrollWidth / 4; if (half > 0) { if (tickX < -half) tickX += half; if (tickX > 0) tickX -= half; }
        tick.style.transform = "translate3d(" + tickX.toFixed(1) + "px,0,0)";
      }
      if (wm) wm.style.transform = "translate3d(" + (-y * 0.45).toFixed(1) + "px,0,0)";
      sayTick();
      if (pon) { pcx += (px - pcx) * 0.18; pcy += (py - pcy) * 0.18; peek.style.transform = "translate3d(" + pcx.toFixed(1) + "px," + pcy.toFixed(1) + "px,0) rotate(" + ((px - pcx) * 0.05).toFixed(2) + "deg)"; }
      requestAnimationFrame(loop);
    })();
  } else {
    // Reduced motion: static grid, header still adapts to dark sections.
    var onScroll = function () {
      var y = scrollY; hd.classList.toggle("is-solid", y > 20);
      var dark = false; darkEls.forEach(function (el) { var r = el.getBoundingClientRect(); if (r.top <= 36 && r.bottom > 36) dark = true; });
      hd.classList.toggle("is-dark", dark);
      if (mbar) { var heroB = $("#top").getBoundingClientRect().bottom, ftT = $(".ft").getBoundingClientRect().top; mbar.classList.toggle("show", heroB < 0 && ftT > innerHeight * 0.85); }
    };
    addEventListener("scroll", onScroll, { passive: true }); onScroll();
  }
})();

