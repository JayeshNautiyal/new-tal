/* ──────────────────────────────────────────────────────────────────────────
   Talhive — sitewide tracking + lead-routing layer
   Loaded on every page via:  <script src="/assets/th-track.js" defer></script>

   Responsibilities:
     1. Bootstrap GA4 (gtag).
     2. Resolve the lead's country -> calendar owner (pratik = India, som = rest).
     3. Capture UTM params on landing (persist for the session).
     4. Fire GA4 funnel events: form_started, form_submit_success,
        form_submit_error, calendar_clicked, thank_you_*_view, marketing_deck_download.
     5. Wrap fetch('/submit.php') so EVERY form on the site is tracked and
        country/calendar_owner are injected into the payload — without editing
        each form's inline handler.
     6. On a successful submission, redirect to the owner's thank-you page,
        carrying lead_id + country + calendar_owner + UTM.

   ▶ CONFIG: replace GA4_ID with the real GA4 Measurement ID before deploy.
   ────────────────────────────────────────────────────────────────────────── */
(function () {
  "use strict";

  /* ===== CONFIG ===================================================== */
  var GA4_ID = "G-EQJ5ZHJ64Q";          // live Measurement ID
  var REDIRECT_TO_THANKYOU = true;       // set false to keep inline success messages
  /* ================================================================== */

  /* ---- GA4 ----------------------------------------------------------
     The canonical gtag snippet is loaded in each page's <head>, which
     defines window.gtag + dataLayer and calls config. We only define a
     safety shim here (no-op if gtag already exists) so thTrack always works,
     and we do NOT re-inject gtag.js (avoids loading the library twice). */
  window.dataLayer = window.dataLayer || [];
  window.gtag = window.gtag || function () { window.dataLayer.push(arguments); };
  // Public helper — events queue in dataLayer until gtag.js is ready.
  window.thTrack = function (name, params) {
    try { gtag("event", name, params || {}); } catch (e) {}
  };

  /* ---- UTM capture (persist for the session) ---------------------- */
  var UTM_KEYS = ["utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content"];
  (function captureUtm() {
    try {
      var qs = new URLSearchParams(window.location.search);
      var found = false, store = {};
      UTM_KEYS.forEach(function (k) {
        var v = qs.get(k);
        if (v) { store[k] = v; found = true; }
      });
      if (found) sessionStorage.setItem("th_utm", JSON.stringify(store));
    } catch (e) {}
  })();
  function getUtm() {
    try { return JSON.parse(sessionStorage.getItem("th_utm") || "{}"); }
    catch (e) { return {}; }
  }
  function utmQuery() {
    var u = getUtm(), parts = [];
    UTM_KEYS.forEach(function (k) { if (u[k]) parts.push(k + "=" + encodeURIComponent(u[k])); });
    return parts.join("&");
  }
  window.thGetUtm = getUtm;
  window.thUtmQuery = utmQuery;

  /* ---- Country / calendar-owner resolution ------------------------ */
  // Map of intl-tel-input dial codes (used by the legacy lead forms) -> ISO2
  var DIAL_TO_ISO = {
    "+91": "in", "+1": "us", "+44": "gb", "+61": "au", "+65": "sg", "+971": "ae",
    "+49": "de", "+33": "fr", "+31": "nl", "+353": "ie", "+41": "ch", "+46": "se",
    "+45": "dk", "+47": "no", "+358": "fi", "+32": "be", "+34": "es", "+39": "it",
    "+81": "jp", "+82": "kr", "+852": "hk", "+64": "nz", "+27": "za", "+966": "sa"
  };

  // Robust geo-IP detection shared with the contact form, cached per session.
  // Uses CORS-friendly, no-key providers that work from the browser:
  //   Primary:  api.country.is        -> { country: "VN" }
  //   Fallback: get.geojs.io          -> { country: "VN" }
  // (ipwho.is dropped free-tier CORS and ipapi.co rate-limits, so both were
  //  silently failing and forcing the "in" default — that was the bug.)
  // The default "in" is NEVER cached, so a failed lookup cannot poison the
  // session for later pages.
  var GEO_KEY = "iti_cc";
  function thGeoFetch(url, ms) {
    return new Promise(function (resolve, reject) {
      var done = false;
      var t = setTimeout(function () { if (!done) { done = true; reject(0); } }, ms || 5000);
      fetch(url).then(function (r) { return r.json(); }).then(
        function (d) { if (!done) { done = true; clearTimeout(t); resolve(d); } },
        function () { if (!done) { done = true; clearTimeout(t); reject(0); } }
      );
    });
  }
  function thCacheCC(cc) {
    cc = (cc || "").toLowerCase();
    if (/^[a-z]{2}$/.test(cc)) { try { sessionStorage.setItem(GEO_KEY, cc); } catch (e) {} return cc; }
    return "";
  }
  // Resolves a 2-letter country code from multiple providers.
  // Tries several CORS-friendly, no-key IP providers in order, then
  // falls back to browser locale/timezone. Returns "" (unknown) only
  // if EVERYTHING fails — it never fabricates a country. A genuine
  // detection is cached; "" is never cached so later pages can retry.
  var GEO_PROVIDERS = [
    { url: "https://api.country.is/",                     key: "country" },
    { url: "https://get.geojs.io/v1/ip/country.json",     key: "country" },
    { url: "https://ipapi.co/json/",                       key: "country_code" },
    { url: "https://ipwho.is/",                            key: "country_code" }
  ];

  // Best-effort country from the browser itself (no network needed).
  // Used only as a last resort when all IP providers are blocked.
  function browserCountryGuess() {
    // 1. Locale region, e.g. "en-IN" -> "IN"
    try {
      var langs = (navigator.languages && navigator.languages.length)
                    ? navigator.languages : [navigator.language || ""];
      for (var i = 0; i < langs.length; i++) {
        var m = String(langs[i]).match(/[-_]([A-Za-z]{2})$/);
        if (m) return m[1].toLowerCase();
      }
    } catch (e) {}
    // 2. Timezone heuristic for the India case specifically
    try {
      var tz = Intl.DateTimeFormat().resolvedOptions().timeZone || "";
      if (/Kolkata|Calcutta/i.test(tz)) return "in";
    } catch (e) {}
    return "";
  }

  function tryProvidersFrom(idx, cb) {
    if (idx >= GEO_PROVIDERS.length) { cb(""); return; }
    var p = GEO_PROVIDERS[idx];
    thGeoFetch(p.url, 4000).then(function (d) {
      var cc = d && (d[p.key] || d.country || d.country_code);
      if (cc && /^[a-z]{2}$/i.test(cc)) { cb(String(cc).toLowerCase()); return; }
      throw 0;
    }).catch(function () { tryProvidersFrom(idx + 1, cb); });
  }

  window.thDetectCountry = function (cb) {
    cb = cb || function () {};
    // cached genuine detection?
    try { var c = sessionStorage.getItem(GEO_KEY); if (c) { cb(c); return; } } catch (e) {}
    tryProvidersFrom(0, function (cc) {
      if (cc) { cb(thCacheCC(cc)); return; }         // genuine IP detection, cached
      var guess = browserCountryGuess();             // last-resort local guess
      if (guess) { cb(guess); return; }              // NOT cached (weaker signal)
      cb("");                                        // truly unknown — never cached, never faked
    });
  };


  // Warm the cache once per session so the signal is ready on later pages.
  (function geoPrime() {
    try { if (sessionStorage.getItem(GEO_KEY)) return; } catch (e) {}
    window.thDetectCountry(function () {});
  })();

  function localeCountry() {
    try {
      var lang = navigator.language || navigator.userLanguage || "";
      var region = (lang.split("-")[1] || "").toLowerCase();
      return region || "";
    } catch (e) { return ""; }
  }

  // Priority: (1) phone dropdown country, (2) geo-IP, (3) browser locale.
  function resolveCountry() {
    // (1) intl-tel-input on the contact form
    try {
      if (window.itiContact && window.itiContact.getSelectedCountryData) {
        var d = window.itiContact.getSelectedCountryData();
        if (d && d.iso2) return d.iso2.toLowerCase();
      }
    } catch (e) {}
    // (1b) legacy lead-form country-code <select id$="-cc">
    try {
      var sel = document.querySelector('select[id$="-cc"]');
      if (sel && sel.value && DIAL_TO_ISO[sel.value]) return DIAL_TO_ISO[sel.value];
    } catch (e) {}
    // (2) geo-IP
    try {
      var geo = sessionStorage.getItem(GEO_KEY);
      if (geo) return geo.toLowerCase();
    } catch (e) {}
    // (3) browser locale
    var loc = localeCountry();
    if (loc) return loc;
    return "in"; // default
  }
  function ownerFor(country) { return (country || "in").toLowerCase() === "in" ? "pratik" : "som"; }
  window.thResolveCountry = resolveCountry;
  window.thOwnerFor = ownerFor;

  /* ---- form_name helper ------------------------------------------- */
  function formName() {
    var p = window.location.pathname.replace(/\/$/, "");
    if (p === "/contact" || p === "/contact.html") return "contact-mandate";
    var slug = p.split("/").filter(Boolean).pop() || "home";
    return "lead:" + slug;
  }
  function pagePath() { return window.location.pathname; }

  /* ---- form_started (delegated, once per form per pageload) -------- */
  var startedForms = new WeakSet();
  function nearestForm(el) {
    return el.closest("form, .fw, [id$='-fw'], #form, .contact-form") || document.body;
  }
  document.addEventListener("focusin", function (e) {
    var t = e.target;
    if (!t || !t.matches || !t.matches("input, select, textarea")) return;
    if (t.type === "hidden") return;
    var f = nearestForm(t);
    if (startedForms.has(f)) return;
    startedForms.add(f);
    window.thTrack("form_started", { form_name: formName(), page: pagePath() });
  }, true);

  /* ---- validation errors -> form_submit_error --------------------- */
  // The inline handlers reveal validation errors by adding class "show" to
  // elements whose id ends in -e / -phe. Observe those to emit error events.
  var lastValErr = 0;
  try {
    var mo = new MutationObserver(function (muts) {
      muts.forEach(function (m) {
        if (m.attributeName !== "class") return;
        var el = m.target;
        if (!el.id || !/-e$|-phe$/.test(el.id)) return;
        if (el.classList && el.classList.contains("show")) {
          var now = Date.now();
          if (now - lastValErr < 400) return;  // debounce a burst of fields
          lastValErr = now;
          window.thTrack("form_submit_error", {
            form_name: formName(), page: pagePath(), error_type: "validation"
          });
        }
      });
    });
    mo.observe(document.documentElement, { subtree: true, attributes: true, attributeFilter: ["class"] });
  } catch (e) {}

  /* ---- Candidates: no calendar, show the CV note instead ------------
     A lead who picked "Explore career opportunities" is tagged lead_type = "Candidate".
     Candidates are never sent to the scheduling page (India or global). The form's own
     confirmation box is replaced with the note below. Clients are unaffected. */
  var CAND_MAIL = "mailto:search@talhive.com?subject=CV%20for%20the%20Talhive%20search%20team";
  window.thCandidateNoteHTML = function () {
    return '<div style="width:44px;height:44px;border:1px solid rgba(28,58,92,.2);margin:0 auto 14px;display:flex;align-items:center;justify-content:center;">' +
      '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#1C3A5C" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="m8 12 3 3 5-6"/></svg></div>' +
      '<h3>Thank you.</h3>' +
      '<p style="max-width:440px;margin:0 auto 12px;">We don\u2019t schedule calls with candidates directly. If you\u2019d like to share your CV/resume, please email it to ' +
      '<a href="' + CAND_MAIL + '" style="color:#1C3A5C;border-bottom:1px solid rgba(28,58,92,.3);text-decoration:none">search@talhive.com</a>.</p>' +
      '<p style="max-width:440px;margin:0 auto 12px;">Our team will review your details and get back to you if a relevant opportunity becomes available.</p>' +
      '<a href="' + CAND_MAIL + '" style="display:block;max-width:440px;margin:20px auto 0;text-align:center;background:#1C3A5C;color:#fff;padding:14px;font-size:13px;font-weight:500;letter-spacing:.05em;text-decoration:none;">Email your CV to search@talhive.com &rarr;</a>';
  };
  window.thShowCandidateNote = function () {
    var tries = 0;
    (function apply() {
      var boxes = document.querySelectorAll(".fok.show");
      for (var i = 0; i < boxes.length; i++) {
        if (boxes[i].getAttribute("data-th-cand")) continue;
        boxes[i].setAttribute("data-th-cand", "1");
        boxes[i].innerHTML = window.thCandidateNoteHTML();
      }
      if (!boxes.length && tries++ < 25) { setTimeout(apply, 100); return; }
      if (!boxes.length) {                       // safety net: a page with a single confirmation box
        var all = document.querySelectorAll(".fok");
        if (all.length === 1) { all[0].classList.add("show"); all[0].setAttribute("data-th-cand", "1"); all[0].innerHTML = window.thCandidateNoteHTML(); }
      }
    })();
  };

  /* ---- fetch wrapper: track + inject country/owner + redirect ----- */
  var realFetch = window.fetch ? window.fetch.bind(window) : null;
  if (realFetch) {
    window.fetch = function (input, init) {
      var url = (typeof input === "string") ? input : (input && input.url) || "";
      var isLead = /\/submit\.php(\?|$)/.test(url) &&
                   init && (init.method || "").toUpperCase() === "POST";

      if (!isLead) return realFetch(input, init);

      // Inject country + calendar_owner into the JSON payload.
      var country = resolveCountry();
      var owner = ownerFor(country);
      var leadEmail = "";
      var isCandidate = false;
      try {
        if (init.body && typeof init.body === "string") {
          var obj = JSON.parse(init.body);
          if (!obj.country) obj.country = country;
          if (!obj.calendar_owner) obj.calendar_owner = owner;
          leadEmail = (obj.email || "").trim();
          isCandidate = (String(obj.lead_type || "").toLowerCase() === "candidate");
          var utm = getUtm();
          if (Object.keys(utm).length && !obj.utm) obj.utm = utm;
          init.body = JSON.stringify(obj);
        }
      } catch (e) {}

      return realFetch(input, init).then(function (res) {
        // Clone so the page's own .then() still gets a readable body.
        res.clone().json().then(function (data) {
          if (data && data.ok) {
            var leadId = data.lead_id || "";
            window.thTrack("form_submit_success", {
              form_name: formName(), page: pagePath(),
              country: country, calendar_owner: owner
            });
            if (isCandidate) {
              window.thTrack("candidate_submit_success", { form_name: formName(), page: pagePath(), country: country });
              window.thShowCandidateNote();
            } else if (REDIRECT_TO_THANKYOU && !window.__thNoRedirect) {
              var dest = owner === "pratik" ? "/schedule-a-call" : "/schedule-a-call-global";
              try { if (leadEmail) sessionStorage.setItem("th_lead_email", leadEmail); } catch (e) {}
              var q = ["country=" + encodeURIComponent(country),
                       "owner=" + owner,
                       leadId ? "lead_id=" + encodeURIComponent(leadId) : "",
                       leadEmail ? "email=" + encodeURIComponent(leadEmail) : ""].filter(Boolean);
              var utmq = utmQuery(); if (utmq) q.push(utmq);
              // gtag uses sendBeacon, so the event survives navigation.
              setTimeout(function () { window.location.href = dest + "?" + q.join("&"); }, 120);
            }
          } else {
            window.thTrack("form_submit_error", {
              form_name: formName(), page: pagePath(), error_type: "server"
            });
          }
        }).catch(function () { /* non-JSON response: ignore */ });
        return res;
      }).catch(function (err) {
        window.thTrack("form_submit_error", {
          form_name: formName(), page: pagePath(), error_type: "network"
        });
        throw err;
      });
    };
  }
})();

/* Talhive: mailto fallback. If a visitor has no email app set to handle mailto links,
   the click does nothing. After the click, if the page did not lose focus, copy the
   address and show a small note with an Open in Gmail option. Links stay unchanged. */
(function () {
  if (window.__thMailtoFallback) return;
  window.__thMailtoFallback = true;

  var toastEl = null, hideTimer = null;

  function parse(href) {
    var rest = href.replace(/^mailto:/i, "");
    var q = rest.indexOf("?");
    var to = decodeURIComponent(q === -1 ? rest : rest.slice(0, q));
    var subject = "";
    if (q !== -1) {
      rest.slice(q + 1).split("&").forEach(function (kv) {
        var p = kv.split("=");
        if (p[0].toLowerCase() === "subject") { subject = decodeURIComponent((p[1] || "").replace(/\+/g, " ")); }
      });
    }
    return { to: to, subject: subject };
  }

  function copyText(text) {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        return navigator.clipboard.writeText(text).catch(function () { legacyCopy(text); });
      }
    } catch (e) { /* fall through */ }
    legacyCopy(text);
  }

  function legacyCopy(text) {
    try {
      var ta = document.createElement("textarea");
      ta.value = text;
      ta.setAttribute("readonly", "");
      ta.style.cssText = "position:fixed;top:0;left:0;opacity:0;";
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      document.body.removeChild(ta);
    } catch (e) { /* ignore */ }
  }

  function hideToast() {
    if (toastEl && toastEl.parentNode) { toastEl.parentNode.removeChild(toastEl); }
    toastEl = null;
    if (hideTimer) { clearTimeout(hideTimer); hideTimer = null; }
  }

  function showToast(info) {
    hideToast();
    var gmail = "https://mail.google.com/mail/?view=cm&fs=1&to=" + encodeURIComponent(info.to) +
      (info.subject ? "&su=" + encodeURIComponent(info.subject) : "");
    var el = document.createElement("div");
    el.setAttribute("role", "status");
    el.style.cssText = "position:fixed;left:50%;bottom:24px;transform:translateX(-50%);z-index:2147483000;" +
      "max-width:min(92vw,460px);background:#1C3A5C;color:#FAF8F4;padding:14px 44px 14px 18px;" +
      "font:14px/1.5 'DM Sans',system-ui,-apple-system,sans-serif;box-shadow:0 10px 30px rgba(14,31,50,.3);";
    var msg = document.createElement("div");
    msg.textContent = "Email address copied: " + info.to + ". If your email app did not open, paste it into a new message.";
    var link = document.createElement("a");
    link.href = gmail;
    link.target = "_blank";
    link.rel = "noopener";
    link.textContent = "Open in Gmail";
    link.style.cssText = "display:inline-block;margin-top:8px;color:#FAF3E0;border-bottom:1px solid rgba(250,243,224,.5);text-decoration:none;";
    var close = document.createElement("button");
    close.type = "button";
    close.setAttribute("aria-label", "Close");
    close.textContent = "\u00d7";
    close.style.cssText = "position:absolute;top:8px;right:12px;background:none;border:0;color:#FAF8F4;font-size:20px;line-height:1;cursor:pointer;";
    close.addEventListener("click", hideToast);
    el.appendChild(msg);
    el.appendChild(link);
    el.appendChild(close);
    document.body.appendChild(el);
    toastEl = el;
    hideTimer = setTimeout(hideToast, 12000);
  }

  document.addEventListener("click", function (e) {
    var a = e.target && e.target.closest ? e.target.closest('a[href^="mailto:"]') : null;
    if (!a) return;
    var info = parse(a.getAttribute("href"));
    if (!info.to) return;
    var left = false;
    function mark() { left = true; }
    window.addEventListener("blur", mark);
    document.addEventListener("visibilitychange", mark);
    setTimeout(function () {
      window.removeEventListener("blur", mark);
      document.removeEventListener("visibilitychange", mark);
      if (left) return;
      copyText(info.to);
      showToast(info);
    }, 1000);
  });
})();
