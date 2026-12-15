/* Renders the portfolio from window.PORTFOLIO (data.js) and wires up interactions. */
(function () {
  "use strict";
  var D = window.PORTFOLIO;
  if (!D) return;

  var ICONS = {
    email: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-10 6L2 7"/></svg>',
    phone: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.8 19.8 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z"/></svg>',
    linkedin: '<svg class="filled" viewBox="0 0 24 24" aria-hidden="true"><path d="M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z"/></svg>',
    github: '<svg class="filled" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 .3a12 12 0 0 0-3.8 23.38c.6.11.82-.26.82-.58v-2.04c-3.34.73-4.04-1.61-4.04-1.61-.55-1.39-1.33-1.76-1.33-1.76-1.09-.74.08-.73.08-.73 1.2.09 1.84 1.24 1.84 1.24 1.07 1.83 2.8 1.3 3.49 1 .11-.78.42-1.31.76-1.61-2.67-.3-5.47-1.33-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.14-.3-.54-1.52.1-3.18 0 0 1.01-.32 3.3 1.23a11.5 11.5 0 0 1 6 0c2.28-1.55 3.29-1.23 3.29-1.23.64 1.66.24 2.88.12 3.18.77.84 1.23 1.91 1.23 3.22 0 4.61-2.8 5.62-5.48 5.92.43.37.82 1.1.82 2.22v3.29c0 .32.21.7.82.58A12 12 0 0 0 12 .3"/></svg>',
    grad: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M22 10 12 5 2 10l10 5 10-5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/></svg>',
    award: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="8" r="6"/><path d="M15.48 12.89 17 22l-5-3-5 3 1.52-9.11"/></svg>'
  };

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function all(sel) { return Array.prototype.slice.call(document.querySelectorAll(sel)); }
  function setText(sel, v) { all(sel).forEach(function (el) { el.textContent = v || ""; }); }
  function setHTML(sel, v) { all(sel).forEach(function (el) { el.innerHTML = v; }); }

  // ---- Basic fields ----
  setText("[data-name]", D.name);
  setText("[data-initials]", D.initials);
  setText("[data-title]", D.title);
  setText("[data-tagline]", D.tagline);
  setText("[data-year]", new Date().getFullYear());
  if (D.location) {
    setText("[data-location]", D.location);
    all("[data-location-wrap]").forEach(function (el) { el.hidden = false; });
  }
  all("[data-resume]").forEach(function (a) {
    if (D.resume) a.href = D.resume; else a.hidden = true;
  });

  // ---- Photo (falls back to initials if the file is missing) ----
  var img = document.querySelector("[data-photo]");
  if (img && D.photo) {
    img.onload = function () {
      img.hidden = false;
      var ini = document.querySelector(".photo-initials");
      if (ini) ini.hidden = true;
    };
    img.src = D.photo;
  }

  // ---- Contacts ----
  var C = D.contact || {};
  var links = [];
  if (C.email) links.push({ k: "email", href: "mailto:" + C.email, label: C.email });
  if (C.linkedin) links.push({ k: "linkedin", href: C.linkedin, label: "LinkedIn" });
  if (C.github) links.push({ k: "github", href: C.github, label: "GitHub" });
  if (C.phone) links.push({ k: "phone", href: "tel:" + C.phone.replace(/[^+\d]/g, ""), label: C.phone });

  function ext(l) { return /^https?:/.test(l.href) ? ' target="_blank" rel="noopener"' : ""; }
  setHTML("[data-socials]", links.map(function (l) {
    return '<a href="' + esc(l.href) + '"' + ext(l) + ' aria-label="' + esc(l.label) + '" title="' + esc(l.label) + '">' + ICONS[l.k] + "</a>";
  }).join(""));
  setHTML("[data-contact]", links.map(function (l) {
    return '<a class="contact-link" href="' + esc(l.href) + '"' + ext(l) + ">" + ICONS[l.k] + "<span>" + esc(l.label) + "</span></a>";
  }).join(""));

  // ---- About & stats ----
  setHTML("[data-about]", (D.about || []).map(function (p) { return "<p>" + esc(p) + "</p>"; }).join(""));
  setHTML("[data-stats]", (D.stats || []).map(function (s) {
    return '<div class="card stat"><span class="stat-value gradient-text">' + esc(s.value) +
      '</span><span class="stat-label">' + esc(s.label) + "</span></div>";
  }).join(""));

  // ---- Skills ----
  function chips(items) {
    return '<ul class="chips">' + (items || []).map(function (i) { return '<li class="chip">' + esc(i) + "</li>"; }).join("") + "</ul>";
  }
  setHTML("[data-skills]", (D.skills || []).map(function (g) {
    return '<div class="card skill-card reveal"><h3>' + esc(g.group) + "</h3>" + chips(g.items) + "</div>";
  }).join(""));

  // ---- Experience ----
  setHTML("[data-experience]", (D.experience || []).map(function (e) {
    var meta = [];
    if (e.client) meta.push("<span><b>Client:</b> " + esc(e.client) + "</span>");
    if (e.project) meta.push("<span><b>Project:</b> " + esc(e.project) + "</span>");
    if (e.location) meta.push("<span>" + esc(e.location) + "</span>");
    return '<li class="tl-item reveal"><article class="card">' +
      '<div class="tl-head"><div><h3 class="tl-role">' + esc(e.role) + '</h3><div class="tl-company">' + esc(e.company) + "</div></div>" +
      '<span class="tl-period">' + esc(e.period) + "</span></div>" +
      '<div class="tl-meta">' + meta.join("") + "</div>" +
      (e.summary ? '<p class="tl-summary">' + esc(e.summary) + "</p>" : "") +
      (e.points && e.points.length ? '<ul class="tl-points">' + e.points.map(function (p) { return "<li>" + esc(p) + "</li>"; }).join("") + "</ul>" : "") +
      chips(e.tech) +
      "</article></li>";
  }).join(""));

  // ---- Education & certifications ----
  setHTML("[data-education]", (D.education || []).map(function (e) {
    return '<div class="card edu-item reveal"><div class="edu-icon">' + ICONS.grad + "</div><div>" +
      '<span class="edu-year">' + esc(e.year) + "</span><h3>" + esc(e.degree) + "</h3>" +
      "<p>" + esc(e.school) + (e.place ? ", " + esc(e.place) : "") + "</p></div></div>";
  }).join(""));
  var certs = D.certifications || [];
  setHTML("[data-certifications]", certs.length ? '<p class="cert-title">Certifications &amp; training</p>' + certs.map(function (c) {
    return '<div class="card edu-item reveal"><div class="edu-icon">' + ICONS.award + "</div><div>" +
      "<h3>" + esc(c.name) + "</h3>" + (c.issuer ? "<p>" + esc(c.issuer) + "</p>" : "") + "</div></div>";
  }).join("") : "");

  // ---- Theme toggle ----
  var root = document.documentElement;
  var toggle = document.getElementById("theme-toggle");
  function label() {
    var dark = root.getAttribute("data-theme") === "dark";
    toggle.setAttribute("aria-label", dark ? "Switch to light theme" : "Switch to dark theme");
    toggle.title = toggle.getAttribute("aria-label");
  }
  label();
  toggle.addEventListener("click", function () {
    var next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    root.setAttribute("data-theme", next);
    localStorage.setItem("theme", next);
    label();
  });

  // ---- Mobile menu ----
  var menuBtn = document.getElementById("menu-toggle");
  var nav = document.getElementById("nav-links");
  menuBtn.addEventListener("click", function () {
    var open = nav.classList.toggle("open");
    menuBtn.setAttribute("aria-expanded", String(open));
  });
  nav.addEventListener("click", function (e) {
    if (e.target.tagName === "A") { nav.classList.remove("open"); menuBtn.setAttribute("aria-expanded", "false"); }
  });

  // ---- Nav shadow + active section ----
  var header = document.querySelector(".nav");
  window.addEventListener("scroll", function () { header.classList.toggle("scrolled", window.scrollY > 10); }, { passive: true });

  if ("IntersectionObserver" in window) {
    var navLinks = all(".nav-links a");
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          navLinks.forEach(function (a) { a.classList.toggle("active", a.getAttribute("href") === "#" + en.target.id); });
        }
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    all("main section[id]").forEach(function (s) { spy.observe(s); });

    var rev = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add("visible"); rev.unobserve(en.target); }
      });
    }, { threshold: 0.12 });
    all(".reveal").forEach(function (el) { rev.observe(el); });
  } else {
    all(".reveal").forEach(function (el) { el.classList.add("visible"); });
  }
})();
