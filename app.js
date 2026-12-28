/* ==========================================================================
   HABAZLAM — app.js
   Single-page app: two sections (hire / learn) + learn drill-down
   (specialization -> language/tool -> resources) + AR/EN language switch.
   No build step, no network.
   النصوص: strings.js (ثابت) و learn-data.js (قسم التعلّم)
   ========================================================================== */
(function () {
  "use strict";
  var d = document;
  var CFG = window.HABAZLAM || {};
  var I18N = window.HZ_I18N || {};
  var LEARN = window.HZ_LEARN || [];
  var LANG_KEY = "habazlam.lang";
  var LANG = "ar";
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var $ = function (s, r) { return (r || d).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || d).querySelectorAll(s)); };
  var esc = function (s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  };

  /* ---------- language: read, persist, apply ---------- */
  function readLang() {
    var v = null;
    try { v = localStorage.getItem(LANG_KEY); } catch (e) {}
    var m = /[?&]lang=(ar|en)(?:&|$)/.exec(location.search);
    if (m) { v = m[1]; try { localStorage.setItem(LANG_KEY, v); } catch (e) {} }
    return v === "en" ? "en" : "ar";
  }
  function t(key) {
    var e = I18N[key];
    if (!e) return "";
    var v = e[LANG];
    return v == null ? "" : v;
  }
  /* pick a { ar:..., en:... } field */
  function pick(o) {
    if (!o) return "";
    var v = o[LANG];
    return v == null ? (o.ar == null ? "" : o.ar) : v;
  }

  function applyLang() {
    var h = d.documentElement;
    h.setAttribute("lang", LANG);
    h.setAttribute("dir", LANG === "en" ? "ltr" : "rtl");

    $$("[data-i18n], [data-i18n-html]").forEach(function (el) {
      var key = el.getAttribute("data-i18n") || el.getAttribute("data-i18n-html");
      var e = I18N[key];
      if (!e) return;
      var v = e[LANG] == null ? "" : e[LANG];
      el.innerHTML = v;
      if (v === "") el.setAttribute("hidden", ""); else el.removeAttribute("hidden");
      if (e.dir) el.setAttribute("dir", e.dir[LANG] || "");
    });

    $$("[data-i18n-aria]").forEach(function (el) {
      var v = t(el.getAttribute("data-i18n-aria"));
      if (v) el.setAttribute("aria-label", v);
    });

    var md = d.querySelector('meta[name="description"]');
    if (md) md.setAttribute("content", t("meta.desc"));
    var ogt = d.querySelector('meta[property="og:title"]');
    if (ogt) ogt.setAttribute("content", t("meta.ogTitle"));
    var ogd = d.querySelector('meta[property="og:description"]');
    if (ogd) ogd.setAttribute("content", t("meta.ogDesc"));

    updateSwitches();
  }

  function updateSwitches() {
    $$(".lbtn").forEach(function (b) {
      b.setAttribute("aria-pressed", b.getAttribute("data-lang") === LANG ? "true" : "false");
    });
    var tl = d.getElementById("tabLang");
    if (tl) tl.setAttribute("aria-label", t("tab.langAria"));
  }

  function setLang(l) {
    if (l !== "ar" && l !== "en") return;
    if (l === LANG) { updateSwitches(); return; }
    LANG = l;
    try { localStorage.setItem(LANG_KEY, l); } catch (e) {}
    applyLang();
    route();  /* re-render the current view in the new language, same route, no scroll jump */
    $$(".view.active .reveal").forEach(function (el) { el.classList.add("in"); });
    updateSwitches();
  }

  /* ---------- phone: one constant in index.html drives every contact link ---------- */
  function intlDigits(raw) {
    var s = String(raw || "").replace(/[^\d+]/g, "").replace(/^\+/, "");
    if (s.indexOf("00") === 0) s = s.slice(2);
    if (s.length === 11 && s.charAt(0) === "0") s = "20" + s.slice(1);
    else if (s.length === 10 && s.charAt(0) === "1") s = "20" + s;
    return s;
  }
  function waLink(text) {
    var base = "https://wa.me/" + intlDigits(CFG.PHONE);
    return text ? base + "?text=" + encodeURIComponent(text) : base;
  }
  (function wireContacts() {
    var shown = String(CFG.PHONE || "").trim();
    var tel = "tel:+" + intlDigits(shown);
    $$("[data-tel]").forEach(function (a) { a.setAttribute("href", tel); });
    $$("[data-tel-display]").forEach(function (a) { a.setAttribute("href", tel); a.textContent = shown; });
    $$("[data-wa-phone]").forEach(function (a) { a.setAttribute("href", waLink(CFG.WA_TEXT)); });
    $$("[data-channel]").forEach(function (a) { a.setAttribute("href", CFG.CHANNEL || "#"); });
    $$("[data-facebook]").forEach(function (a) { a.setAttribute("href", CFG.FACEBOOK || "#"); });
  })();

  /* ---------- preloader ---------- */
  function hidePre() {
    var p = d.getElementById("pre");
    if (!p) return;
    p.classList.add("done");
    setTimeout(function () { p.style.display = "none"; }, 650);
  }
  if (d.readyState !== "loading") setTimeout(hidePre, 220);
  else d.addEventListener("DOMContentLoaded", function () { setTimeout(hidePre, 220); });
  window.addEventListener("load", function () { setTimeout(hidePre, 120); });
  setTimeout(hidePre, 1400);

  var yr = d.getElementById("yr");
  if (yr) yr.textContent = new Date().getFullYear();

  /* ---------- scroll chrome ---------- */
  var nav = d.getElementById("nav"), prog = d.getElementById("prog"), tabbar = d.getElementById("tabbar");
  function onScroll() {
    var y = window.pageYOffset || d.documentElement.scrollTop;
    if (nav) nav.classList.toggle("solid", y > 20);
    var h = d.documentElement.scrollHeight - window.innerHeight;
    if (prog) prog.style.width = (h > 0 ? Math.min(100, (y / h) * 100) : 0) + "%";
    if (tabbar) tabbar.classList.toggle("show", y > 160);
  }
  window.addEventListener("scroll", onScroll, { passive: true });

  /* ---------- reveal on scroll ---------- */
  var io = null;
  if ("IntersectionObserver" in window) {
    io = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
      });
    }, { threshold: 0.08, rootMargin: "0px 0px -5% 0px" });
  }
  function observeReveals() {
    var items = $$(".view.active .reveal");
    if (!io) { items.forEach(function (el) { el.classList.add("in"); }); return; }
    items.forEach(function (el) {
      if (el.classList.contains("in")) return;
      io.observe(el);
    });
  }

  /* ======================================================================
     LEARNING HUB — icons + counters (data lives in learn-data.js)
     ====================================================================== */
  var ICONS = {
    code: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="2.5" y="4" width="19" height="15" rx="2.5"/><path d="M2.5 8.5h19"/><path d="M9.5 12.5 7 15l2.5 2.5M14.5 12.5 17 15l-2.5 2.5"/></svg>',
    palette: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3a9 9 0 0 0 0 18c1.4 0 2-1 2-1.9 0-1-.7-1.4-.7-2.2 0-.9.7-1.4 1.7-1.4H18a3 3 0 0 0 3-3A9 9 0 0 0 12 3z"/><circle cx="7.5" cy="10.5" r="1.2"/><circle cx="11" cy="7.5" r="1.2"/><circle cx="15.5" cy="9" r="1.2"/></svg>',
    phone: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="6" y="2.5" width="12" height="19" rx="2.5"/><path d="M10.5 5.5h3"/><path d="m10 11-1.6 1.9L10 14.8M14 11l1.6 1.9L14 14.8"/></svg>',
    brain: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M9 3a3 3 0 0 0-3 3 3 3 0 0 0-1 5.8A3 3 0 0 0 6.5 17 3 3 0 0 0 12 18.5 3 3 0 0 0 17.5 17 3 3 0 0 0 19 11.8 3 3 0 0 0 18 6a3 3 0 0 0-3-3 3 3 0 0 0-3 1.5A3 3 0 0 0 9 3z"/><path d="M12 4.5v15"/></svg>'
  };

  var learnBody = d.getElementById("learnBody");
  var statsEl = d.getElementById("learnStats");
  var totalTracks = LEARN.reduce(function (n, s) { return n + s.tracks.length; }, 0);
  var totalRes = LEARN.reduce(function (n, s) {
    return n + s.tracks.reduce(function (m, t) { return m + t.res.length; }, 0);
  }, 0);

  function specById(id) {
    for (var i = 0; i < LEARN.length; i++) if (LEARN[i].id === id) return LEARN[i];
    return null;
  }
  function trackById(spec, id) {
    for (var i = 0; i < spec.tracks.length; i++) if (spec.tracks[i].id === id) return spec.tracks[i];
    return null;
  }
  function host(u) {
    try { return new URL(u).hostname.replace(/^www\./, ""); } catch (e) { return ""; }
  }
  function crumbs(parts) {
    return '<nav class="crumbs" aria-label="' + esc(t("hub.crumbsAria")) + '">' + parts.map(function (p, i) {
      var sep = i ? '<span class="sep" aria-hidden="true">‹</span>' : "";
      if (p.href) return sep + '<a href="' + p.href + '">' + esc(p.t) + "</a>";
      return sep + '<span class="cur" aria-current="page">' + esc(p.t) + "</span>";
    }).join("") + "</nav>";
  }
  var EXTERNAL = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 4h6v6"/><path d="M20 4 11 13"/><path d="M18 14v5a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h5"/></svg>';
  var ARROW = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19 12H5"/><path d="m11 18-6-6 6-6"/></svg>';

  function renderStats() {
    if (!statsEl) return;
    statsEl.innerHTML =
      '<span class="stat"><b>' + LEARN.length + "</b> " + esc(t("hub.statSpecs")) + "</span>" +
      '<span class="stat"><b>' + totalTracks + "</b> " + esc(t("hub.statTracks")) + "</span>" +
      '<span class="stat"><b>' + totalRes + "</b> " + esc(t("hub.statRes")) + "</span>";
  }

  function renderHub() {
    learnBody.innerHTML =
      '<div class="grid-spec">' + LEARN.map(function (s, i) {
        var S = pick(s);
        return '<a class="spec reveal d' + (i % 4) + '" href="#/learn/' + s.id + '">' +
          '<div class="sico" aria-hidden="true">' + ICONS[s.icon] + "</div>" +
          "<h3>" + esc(S.title) + "</h3>" +
          (S.sub ? '<div class="sen">' + esc(S.sub) + "</div>" : "") +
          "<p>" + esc(S.desc) + "</p>" +
          '<div class="tags">' + s.tracks.map(function (tr) { return "<span>" + esc(pick(tr).title) + "</span>"; }).join("") + "</div>" +
          '<span class="go">' + s.tracks.length + " " + esc(t("hub.tracksN")) + " · " + esc(t("hub.start")) + " " +
          ARROW + "</span>" +
          "</a>";
      }).join("") + "</div>" +
      '<div class="tip reveal"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 18h6M10 21h4"/><path d="M12 3a6 6 0 0 0-3.5 10.9c.6.5.9 1.2.9 1.9v.2h5.2v-.2c0-.7.3-1.4.9-1.9A6 6 0 0 0 12 3z"/></svg><span>' + esc(t("hub.tipHub")) + "</span></div>";
  }

  function renderSpec(spec) {
    var S = pick(spec);
    learnBody.innerHTML =
      crumbs([{ t: t("hub.root"), href: "#/learn" }, { t: S.title }]) +
      '<div class="track-hero reveal">' +
        '<div class="th-top">' +
          '<div class="tico" aria-hidden="true">' + ICONS[spec.icon] + "</div>" +
          "<div><h3>" + esc(S.title) + "</h3>" + (S.sub ? '<div class="sen">' + esc(S.sub) + "</div>" : "") + "</div>" +
        "</div>" +
        "<p>" + esc(S.desc) + "</p>" +
        '<div class="tagline">' + spec.tracks.length + " " + esc(t("hub.tracksN")) + " · " + esc(t("hub.pickOne")) + "</div>" +
      "</div>" +
      '<div class="tracklist">' + spec.tracks.map(function (tr, i) {
        var T = pick(tr);
        return '<a class="trackcard reveal d' + (i % 4) + '" href="#/learn/' + spec.id + "/" + tr.id + '">' +
          '<div class="tico" aria-hidden="true">' + esc(tr.badge) + "</div>" +
          '<div class="tbody">' +
            "<h4>" + esc(T.title) + (T.sub ? '<span class="sen">' + esc(T.sub) + "</span>" : "") + "</h4>" +
            "<p>" + esc(T.desc) + "</p>" +
            '<div class="meta"><span><b>' + T.learn.length + "</b> " + esc(t("hub.learnPts")) + "</span><span><b>" + tr.res.length + "</b> " + esc(t("hub.freeRes")) + "</span></div>" +
          "</div>" +
          '<span class="arrow" aria-hidden="true">' + ARROW + "</span>" +
          "</a>";
      }).join("") + "</div>";
  }

  function renderTrack(spec, track) {
    var S = pick(spec), T = pick(track);
    var idx = spec.tracks.indexOf(track);
    var next = spec.tracks[idx + 1];
    learnBody.innerHTML =
      crumbs([{ t: t("hub.root"), href: "#/learn" }, { t: S.title, href: "#/learn/" + spec.id }, { t: T.title }]) +
      '<div class="track-hero reveal">' +
        '<div class="th-top">' +
          '<div class="tico" aria-hidden="true">' + esc(track.badge) + "</div>" +
          "<div><h3>" + esc(T.title) + "</h3>" + (T.sub ? '<div class="sen">' + esc(T.sub) + "</div>" : "") + "</div>" +
        "</div>" +
        "<p>" + esc(T.desc) + "</p>" +
        '<div class="tagline">' + esc(S.title) + " · " + T.learn.length + " " + esc(t("hub.pts")) + " · " + track.res.length + " " + esc(t("hub.res")) + "</div>" +
      "</div>" +
      '<div class="panel reveal d1"><h4><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 11.5 11.5 14 16 8.5"/><circle cx="12" cy="12" r="9"/></svg>' + esc(t("hub.whatLearn")) + "</h4>" +
        '<ul class="learn-list">' + T.learn.map(function (x) {
          return '<li><span class="tick" aria-hidden="true">✓</span><span>' + esc(x) + "</span></li>";
        }).join("") + "</ul></div>" +
      '<div class="panel reveal d2"><h4><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v18H6.5A2.5 2.5 0 0 1 4 18.5z"/><path d="M8 7h8M8 11h6"/></svg>' + esc(t("hub.resStart")) + " (" + track.res.length + ")</h4>" +
        '<div class="reslist">' + track.res.map(function (r, i) {
          var R = pick(r);
          return '<a class="res" href="' + esc(r.u) + '" target="_blank" rel="noopener noreferrer">' +
            '<span class="rn" aria-hidden="true">0' + (i + 1) + "</span>" +
            '<span class="rb"><span class="rt">' + esc(R.n) + '<span class="lang">' + esc(r.lang) + "</span></span>" +
            '<span class="rd">' + esc(R.d) + "</span>" +
            '<span class="host">' + esc(host(r.u)) + "</span></span>" +
            '<span class="out" aria-hidden="true">' + EXTERNAL + "</span>" +
            "</a>";
        }).join("") + "</div></div>" +
      '<div class="tip reveal"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 2.5 20 6v6c0 5-3.4 8.3-8 9.5-4.6-1.2-8-4.5-8-9.5V6z"/><path d="m8.5 12 2.5 2.5 4.5-5"/></svg><span>' + esc(t("hub.tipTrack")) + "</span></div>" +
      '<div class="nextrow">' +
        '<a class="btn btn-ghost" href="#/learn/' + spec.id + '">' +
          (LANG === "en" ? "Back to all " + esc(S.title) + " tracks" : esc(t("hub.backTo")) + " " + esc(S.title)) +
        "</a>" +
        (next ? '<a class="btn btn-blue" href="#/learn/' + spec.id + "/" + next.id + '">' + esc(t("hub.next")) + " " + esc(pick(next).title) + "</a>" : "") +
      "</div>";
  }

  /* ======================================================================
     ROUTER — #/hire  |  #/learn  |  #/learn/<spec>  |  #/learn/<spec>/<track>
     ====================================================================== */
  var hireView = d.getElementById("view-hire");
  var learnView = d.getElementById("view-learn");
  var currentView = null;

  function setDocTitle(view, spec, track) {
    var brand = t("doc.brand");
    if (view === "learn") {
      var title = track ? pick(track).title + " · " + pick(spec).title
                        : (spec ? pick(spec).title : t("doc.learn"));
      d.title = title + " | " + brand;
    } else {
      d.title = t("meta.title");
    }
  }

  function route() {
    var raw = (location.hash || "").replace(/^#\/?/, "");
    var p = raw.split("/").filter(Boolean);
    var view = "hire", spec = null, track = null;
    if (p[0] === "learn") {
      view = "learn";
      if (p[1]) {
        spec = specById(p[1]);
        if (spec && p[2]) track = trackById(spec, p[2]);
      }
    }
    if (hireView) hireView.classList.toggle("active", view === "hire");
    if (learnView) learnView.classList.toggle("active", view === "learn");
    if (learnView) learnView.classList.toggle("deep", !!(view === "learn" && spec));
    $$("[data-route]").forEach(function (a) {
      if (a.getAttribute("data-route") === view) a.setAttribute("aria-current", "page");
      else a.removeAttribute("aria-current");
    });
    if (view === "learn" && learnBody) {
      renderStats();
      if (track) renderTrack(spec, track);
      else if (spec) renderSpec(spec);
      else renderHub();
    }
    setDocTitle(view, spec, track);
    if (currentView !== view + (spec ? "/" + spec.id : "") + (track ? "/" + track.id : "")) {
      window.scrollTo(0, 0);
    }
    currentView = view + (spec ? "/" + spec.id : "") + (track ? "/" + track.id : "");
    observeReveals();
    onScroll();
  }

  /* smooth in-page scroll for the "Hire us" button (no hash change) */
  $$("[data-scroll]").forEach(function (a) {
    a.addEventListener("click", function (e) {
      var el = d.getElementById(a.getAttribute("data-scroll"));
      if (!el) return;
      e.preventDefault();
      el.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
    });
  });

  /* ---------- language switch: one tap, no reload ---------- */
  $$(".lbtn").forEach(function (b) {
    b.addEventListener("click", function () { setLang(b.getAttribute("data-lang")); });
  });
  var tabLang = d.getElementById("tabLang");
  if (tabLang) {
    tabLang.addEventListener("click", function () { setLang(LANG === "ar" ? "en" : "ar"); });
  }

  /* ---------- hero: typewriter ---------- */
  var typed = d.getElementById("typed");
  if (typed) {
    var lines = [
      "const future = await habazlam.build(idea);",
      "deploy(solutions); // A Better Future",
      'export default "Your Ideas, Our Code";',
      "// from idea to reality، together"
    ];
    if (reduce) {
      typed.textContent = lines[0];
    } else {
      var li = 0, ci = 0, deleting = false;
      var tick = function () {
        var line = lines[li];
        if (!deleting) {
          ci++;
          typed.textContent = line.slice(0, ci);
          if (ci >= line.length) { deleting = true; return setTimeout(tick, 1700); }
        } else {
          ci -= 2;
          if (ci <= 0) { ci = 0; deleting = false; li = (li + 1) % lines.length; }
          typed.textContent = line.slice(0, Math.max(ci, 0));
        }
        setTimeout(tick, deleting ? 22 : 48);
      };
      tick();
    }
  }

  /* ---------- hero: card tilt (pointer devices) ---------- */
  if (!reduce && window.matchMedia("(hover: hover)").matches) {
    $$(".card").forEach(function (card) {
      card.addEventListener("mousemove", function (e) {
        var r = card.getBoundingClientRect();
        var px = (e.clientX - r.left) / r.width - 0.5;
        var py = (e.clientY - r.top) / r.height - 0.5;
        card.style.transform = "translateY(-6px) rotateX(" + (-py * 6).toFixed(2) + "deg) rotateY(" + (px * 8).toFixed(2) + "deg)";
      });
      card.addEventListener("mouseleave", function () { card.style.transform = ""; });
    });
  }

  /* ---------- hero: particle constellation ---------- */
  var cv = d.getElementById("stars");
  if (cv && !reduce) {
    var ctx = cv.getContext("2d"), pts = [], w = 0, h = 0, raf = null, mx = -999, my = -999;
    var size = function () {
      var r = cv.parentElement.getBoundingClientRect();
      var dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = r.width; h = r.height;
      cv.width = w * dpr; cv.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      var n = Math.min(70, Math.max(24, Math.round((w * h) / 22000)));
      pts = [];
      for (var i = 0; i < n; i++) {
        pts.push({ x: Math.random() * w, y: Math.random() * h, vx: (Math.random() - 0.5) * 0.28, vy: (Math.random() - 0.5) * 0.28, r: Math.random() * 1.6 + 0.5 });
      }
    };
    var draw = function () {
      ctx.clearRect(0, 0, w, h);
      for (var i = 0; i < pts.length; i++) {
        var p = pts[i];
        p.x += p.vx; p.y += p.vy;
        if (p.x < 0 || p.x > w) p.vx *= -1;
        if (p.y < 0 || p.y > h) p.vy *= -1;
        var dxm = p.x - mx, dym = p.y - my, dm = Math.sqrt(dxm * dxm + dym * dym);
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, 6.2832);
        ctx.fillStyle = dm < 130 ? "rgba(140,240,255,.9)" : "rgba(80,200,240,.55)";
        ctx.fill();
        for (var j = i + 1; j < pts.length; j++) {
          var q = pts[j], dx = p.x - q.x, dy = p.y - q.y, dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 118) {
            ctx.beginPath();
            ctx.moveTo(p.x, p.y); ctx.lineTo(q.x, q.y);
            ctx.strokeStyle = "rgba(34,211,238," + (0.16 * (1 - dist / 118)).toFixed(3) + ")";
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }
      }
      raf = requestAnimationFrame(draw);
    };
    cv.addEventListener("mousemove", function (e) { var r = cv.getBoundingClientRect(); mx = e.clientX - r.left; my = e.clientY - r.top; });
    cv.addEventListener("mouseleave", function () { mx = my = -999; });
    size(); draw();
    var rt;
    window.addEventListener("resize", function () { clearTimeout(rt); rt = setTimeout(size, 200); });
    d.addEventListener("visibilitychange", function () {
      if (d.hidden) cancelAnimationFrame(raf);
      else raf = requestAnimationFrame(draw);
    });
  }

  /* ---------- boot ---------- */
  LANG = readLang();
  applyLang();
  window.addEventListener("hashchange", route);
  route();
})();
