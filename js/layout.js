/* Shared header, menu drawer and footer for every page, the consent gate, and optional analytics. */
(function () {
  const S = window.SITE;
  const P = window.PRODUCTS || [];

  const isPlaceholder = (v) => !v || /^\[[A-Z0-9_]+\]$/.test(v);
  window.isPlaceholder = isPlaceholder;

  const esc = (s) =>
    String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
  window.esc = esc;

  const icon = {
    menu: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 6h18M3 12h18M3 18h18"/></svg>',
    close: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>',
    instagram:
      '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="0.6" class="fill"/></svg>',
  };
  icon.sun =
    '<svg class="sun" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>';
  icon.moon = '<svg class="moon" viewBox="0 0 24 24" aria-hidden="true"><path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z"/></svg>';
  icon.chevron = '<svg class="chevron" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg>';
  window.ICONS = icon;

  // Which top-level section is this page in?
  const page = document.body.dataset.page || "";
  const params = new URLSearchParams(location.search);
  let section = "";
  if (page === "shop") section = params.get("cat") || "all";
  if (page === "product") {
    const p = P.find((x) => x.id === params.get("id"));
    section = p ? p.category : "";
  }

  const shopNav = [
    { key: "hats", label: "Hats", href: "shop.html?cat=hats" },
    { key: "hoodies", label: "Hoodies", href: "shop.html?cat=hoodies" },
    { key: "outerwear", label: "Outerwear", href: "shop.html?cat=outerwear" },
    { key: "all", label: "Shop all", href: "shop.html" },
  ];
  // Header shows Contact only. The menu drawer tucks the help and legal pages under a
  // "Read More" toggle (open by default when you're on one of them), since the footer hides
  // its link columns on phones.
  const infoNav = [{ key: "contact", label: "Contact", href: "contact.html" }];
  const drawerInfoNav = [
    { key: "about", label: "About", href: "about.html" },
    ...infoNav,
    { key: "faq", label: "FAQ", href: "faq.html" },
    { key: "", label: "Shipping and returns", href: "faq.html#shipping" },
    { key: "terms", label: "Terms", href: "terms.html" },
    { key: "privacy", label: "Privacy", href: "privacy.html" },
  ];
  const link = (n, cls = "") => {
    const active = !!n.key && (n.key === section || n.key === page);
    return `<a class="${cls}${active ? " is-active" : ""}" href="${n.href}"${active ? ' aria-current="page"' : ""}>${n.label}</a>`;
  };

  const igUrl = isPlaceholder(S.instagram) ? "" : `https://www.instagram.com/${encodeURIComponent(S.instagram)}/`;
  const igLink = igUrl
    ? `<a class="icon-btn" href="${igUrl}" target="_blank" rel="noopener" aria-label="${S.name} on Instagram">${icon.instagram}</a>`
    : "";

  const header = `
    <a class="skip-link" href="#main">Skip to content</a>
    <header class="site-header">
      <div class="header-inner">
        <button class="icon-btn menu-btn" type="button" aria-label="Open menu" aria-expanded="false" aria-controls="drawer">${icon.menu}</button>
        <a class="brand" href="index.html"><img class="logo" src="img/logo/gsta.png" alt="${S.name} home" width="361" height="240"></a>
        <nav class="nav-primary" aria-label="Shop">${shopNav.map((n) => link(n)).join("")}</nav>
        <div class="header-end">
          <nav class="nav-secondary" aria-label="Info">${infoNav.map((n) => link(n)).join("")}</nav>
          ${igLink}
          <button class="theme-switch" type="button" role="switch" aria-checked="false" aria-label="Dark mode"><span class="knob">${icon.sun}${icon.moon}</span></button>
        </div>
      </div>
    </header>
    <div class="drawer" id="drawer" hidden>
      <div class="drawer-scrim" data-close></div>
      <div class="drawer-panel" role="dialog" aria-modal="true" aria-label="Menu">
        <div class="drawer-top">
          <a class="brand" href="index.html"><img class="logo" src="img/logo/gsta.png" alt="${S.name} home" width="361" height="240"></a>
          <button class="icon-btn" type="button" aria-label="Close menu" data-close>${icon.close}</button>
        </div>
        <nav class="drawer-shop" aria-label="Shop">${shopNav.map((n) => link(n)).join("")}</nav>
        <nav class="drawer-info" aria-label="Info">
          <details${drawerInfoNav.some((n) => n.key && n.key === page) ? " open" : ""}>
            <summary>Read More ${icon.chevron}</summary>
            <div class="drawer-info-links">
              ${drawerInfoNav.map((n) => link(n)).join("")}
              ${igUrl ? `<a href="${igUrl}" target="_blank" rel="noopener">Instagram</a>` : ""}
            </div>
          </details>
        </nav>
      </div>
    </div>`;

  const year = new Date().getFullYear();
  const footer = `
    <footer class="site-footer">
      <a class="footer-brand" href="index.html"><img class="logo" src="img/logo/gsta.png" alt="${S.name} home" width="361" height="240"></a>
      <div class="footer-cols">
        <div>
          <h2>Shop</h2>
          <a href="shop.html?cat=hats">Hats</a>
          <a href="shop.html?cat=hoodies">Hoodies</a>
          <a href="shop.html?cat=outerwear">Outerwear</a>
          <a href="shop.html">Shop all</a>
        </div>
        <div>
          <h2>Help</h2>
          <a href="faq.html">FAQ</a>
          <a href="faq.html#shipping">Shipping and returns</a>
          <a href="contact.html">Contact</a>
        </div>
        <div>
          <h2>${S.name}</h2>
          <a href="about.html">About</a>
          <a href="terms.html">Terms</a>
          <a href="privacy.html">Privacy</a>
        </div>
        ${igUrl ? `<div><h2>Follow</h2><a href="${igUrl}" target="_blank" rel="noopener">Instagram</a></div>` : ""}
      </div>
      <p class="footer-legal">&copy; ${year} ${S.name}. All rights reserved. <button class="link-btn" type="button" data-consent-open>Cookie settings</button></p>
    </footer>`;

  const h = document.getElementById("site-header");
  if (h) h.outerHTML = header;
  const f = document.getElementById("site-footer");
  if (f) f.outerHTML = footer;

  // Fill shared copy: <span data-site="email"></span> etc.
  document.querySelectorAll("[data-site]").forEach((el) => {
    const v = S[el.dataset.site];
    if (v == null) return;
    if (el.dataset.site === "email" && !isPlaceholder(v)) {
      el.innerHTML = `<a href="mailto:${esc(v)}">${esc(v)}</a>`;
    } else {
      el.textContent = v;
    }
  });

  // Menu drawer
  const drawer = document.getElementById("drawer");
  const openBtn = document.querySelector(".menu-btn");
  if (drawer && openBtn) {
    const close = () => {
      drawer.classList.remove("is-open");
      openBtn.setAttribute("aria-expanded", "false");
      document.body.classList.remove("no-scroll");
      setTimeout(() => (drawer.hidden = true), 200);
      openBtn.focus();
    };
    openBtn.addEventListener("click", () => {
      drawer.hidden = false;
      requestAnimationFrame(() => drawer.classList.add("is-open"));
      openBtn.setAttribute("aria-expanded", "true");
      document.body.classList.add("no-scroll");
      drawer.querySelector("[data-close].icon-btn").focus();
    });
    drawer.querySelectorAll("[data-close]").forEach((el) => el.addEventListener("click", close));
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && !drawer.hidden) close();
    });
  }

  // Dark mode switch. The choice is remembered; with no choice saved, the device setting wins.
  // (An inline script in each page's <head> applies a saved choice before first paint.)
  const root = document.documentElement;
  const media = window.matchMedia("(prefers-color-scheme: dark)");
  const themeMeta = document.querySelector('meta[name="theme-color"]');
  const currentTheme = () => root.dataset.theme || (media.matches ? "dark" : "light");
  const themeSwitch = document.querySelector(".theme-switch");
  function syncTheme() {
    const dark = currentTheme() === "dark";
    if (themeSwitch) themeSwitch.setAttribute("aria-checked", String(dark));
    if (themeMeta) themeMeta.setAttribute("content", dark ? "#000000" : "#ffffff");
  }
  if (themeSwitch) {
    themeSwitch.addEventListener("click", () => {
      const next = currentTheme() === "dark" ? "light" : "dark";
      root.dataset.theme = next;
      try {
        localStorage.setItem("theme", next);
      } catch (e) {}
      syncTheme();
    });
  }
  media.addEventListener("change", syncTheme);
  syncTheme();

  /* ---------- Consent gate ----------
     A card that freezes the page until the visitor accepts or rejects. Nothing optional
     (analytics today, anything else later) loads until it's accepted.
     To gate something new: add its name to CONSENT_CATEGORIES, then wrap its loader in
     window.CONSENT.whenGranted("name", () => { ... }).
     Bump CONSENT_VERSION whenever the categories change, so everyone is asked again. */
  const CONSENT_KEY = "consent";
  const CONSENT_VERSION = 1;
  const CONSENT_CATEGORIES = ["analytics"];
  const waiting = {}; // category -> loaders to run once it's granted

  function readConsent() {
    try {
      const c = JSON.parse(localStorage.getItem(CONSENT_KEY));
      return c && c.v === CONSENT_VERSION ? c : null;
    } catch (e) {
      return null;
    }
  }
  let consent = readConsent();

  function runGranted() {
    CONSENT_CATEGORIES.forEach((cat) => {
      if (!consent || !consent[cat] || !waiting[cat]) return;
      waiting[cat].splice(0).forEach((fn) => fn());
    });
  }

  function saveConsent(accepted) {
    const hadAnalytics = !!(consent && consent.analytics);
    consent = { v: CONSENT_VERSION, at: new Date().toISOString() };
    CONSENT_CATEGORIES.forEach((cat) => (consent[cat] = accepted));
    try {
      localStorage.setItem(CONSENT_KEY, JSON.stringify(consent));
    } catch (e) {}
    // Taking consent back can't unload a script that's already running; a reload does.
    if (hadAnalytics && !accepted) location.reload();
    else runGranted();
  }

  window.CONSENT = {
    granted: (cat) => !!(consent && consent[cat]),
    whenGranted(cat, fn) {
      (waiting[cat] = waiting[cat] || []).push(fn);
      runGranted();
    },
    open: () => openGate(),
  };

  let gate = null;
  function openGate() {
    if (!gate) {
      gate = document.createElement("dialog");
      gate.className = "gate";
      gate.setAttribute("aria-label", "Cookie consent"); // no visible title, so screen readers get this name
      gate.setAttribute("aria-describedby", "gate-text");
      gate.innerHTML = `
        <img class="gate-img" src="img/consent/hats-cash.jpg" alt="Six airbrushed trucker hats piled with hundred-dollar bills" width="1000" height="1000">
        <div class="gate-body">
          <p id="gate-text">We'd like to use analytics cookies to see which pieces get looked at, so we know what to make next. Nothing is tracked unless you accept. <a class="text-link" href="privacy.html">Privacy</a></p>
          <div class="gate-actions">
            <button class="btn" type="button" data-consent="accept">Accept</button>
            <button class="btn btn-outline" type="button" data-consent="reject">Reject</button>
          </div>
        </div>`;
      // Escape doesn't dismiss it: the visitor picks one of the two buttons. (Some browsers
      // close it on a second Escape anyway; then nothing is saved and it's asked again next page.)
      gate.addEventListener("cancel", (e) => e.preventDefault());
      gate.addEventListener("close", () => document.body.classList.remove("no-scroll"));
      gate.querySelectorAll("[data-consent]").forEach((b) =>
        b.addEventListener("click", () => {
          gate.close();
          saveConsent(b.dataset.consent === "accept");
        })
      );
      document.body.appendChild(gate);
    }
    if (gate.open) return;
    document.body.classList.add("no-scroll");
    gate.showModal(); // showModal makes everything behind it inert
    gate.querySelector('[data-consent="accept"]').focus();
  }

  // Footer "Cookie settings" reopens the card so the choice can be changed
  document.querySelectorAll("[data-consent-open]").forEach((b) => b.addEventListener("click", openGate));

  // Not on the Privacy page itself, so the policy can be read before choosing
  if (!consent && page !== "privacy" && typeof HTMLDialogElement === "function") openGate();

  // Google Analytics: only once a real ID is set in catalog.js AND the visitor accepted
  if (!isPlaceholder(S.gaId)) {
    window.CONSENT.whenGranted("analytics", () => {
      const s = document.createElement("script");
      s.async = true;
      s.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(S.gaId)}`;
      document.head.appendChild(s);
      window.dataLayer = window.dataLayer || [];
      window.gtag = function () {
        dataLayer.push(arguments);
      };
      gtag("js", new Date());
      gtag("config", S.gaId);
    });
  }
})();
