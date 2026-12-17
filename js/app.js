/* ==========================================================================
   App — renders window.PORTFOLIO, handles PT|EN and hash routing.
   No build step, no dependencies: works opened straight from the file system.
   ========================================================================== */
(function () {
  "use strict";

  const DATA = window.PORTFOLIO;
  const STORAGE_KEY = "portfolio.lang";
  const LANGS = { pt: "pt-BR", en: "en" };
  const ROUTES = {
    curriculum: { kicker: "Curriculum Vitae" },
    projects:   { kicker: "Opera & Proiecta" }
  };
  const DEFAULT_ROUTE = "curriculum";

  let lang = readStoredLang() || DATA.meta.defaultLang || "pt";

  /* ---------- helpers ---------------------------------------------------- */
  const $  = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  function t(value) {
    if (value == null) return "";
    if (typeof value === "object") return value[lang] ?? value.pt ?? "";
    return String(value);
  }

  function esc(str) {
    return String(str).replace(/[&<>"']/g, (c) => ({
      "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
    })[c]);
  }

  function readStoredLang() {
    try { const v = localStorage.getItem(STORAGE_KEY); return v in LANGS ? v : null; }
    catch (_) { return null; }
  }
  function storeLang(v) { try { localStorage.setItem(STORAGE_KEY, v); } catch (_) {} }

  /* ---------- list templates -------------------------------------------- */
  const templates = {
    education: (e) => `
      <li>
        <span class="edu-years">${esc(e.years)}</span>
        <span class="edu-title">${esc(t(e.title))}</span>
        <span class="edu-inst">${esc(t(e.institution))}</span>
      </li>`,

    // A skill entry is either a group { group, items } or a single skill.
    skills: (s) => {
      if (s.items) {
        return `
      <li class="skill-group">
        <p class="skill-group__title">${esc(t(s.group))}</p>
        <ul class="skill-group__items">${s.items.map(templates.skills).join("")}</ul>
      </li>`;
      }
      const level = Math.max(0, Math.min(100, Number(s.level) || 0));
      const name = esc(t(s.name));
      return `
      <li>
        <div class="skill-row">
          <span class="skill-name">${name}</span>
          <span class="skill-value" aria-hidden="true">${level}</span>
        </div>
        <div class="skill-bar" role="progressbar" aria-label="${name}"
             aria-valuemin="0" aria-valuemax="100" aria-valuenow="${level}">
          <span class="skill-bar__fill" style="--level:${level / 100}"></span>
        </div>
      </li>`;
    },

    languages: (l) => `
      <li>
        <span class="lang-name">${esc(t(l.name))}</span>
        <span class="lang-level">${esc(t(l.level))}</span>
      </li>`,

    experience: (x) => {
      const current = !x.end;
      const end = current ? t(DATA.ui.present) : x.end;
      return `
      <li class="${current ? "is-current" : ""}">
        <p class="tl-years">${esc(x.start)}<small>— ${esc(end)}</small></p>
        <p class="tl-role">${esc(t(x.role))}</p>
        <p class="tl-company">${esc(t(x.company))}</p>
        <p class="tl-desc">${esc(t(x.description))}</p>
      </li>`;
    },

    interests: (i) => `<li>${esc(t(i))}</li>`,

    contacts: (c) => {
      const external = /^https?:/i.test(c.href);
      return `
      <li>
        <a href="${esc(c.href)}"${external ? ' target="_blank" rel="noopener noreferrer"' : ""}>
          <span class="contact-label">${esc(t(c.label))}</span>
          <span class="contact-value">${esc(t(c.value))}</span>
        </a>
      </li>`;
    }
  };

  /* ---------- render ----------------------------------------------------- */
  function render() {
    document.documentElement.lang = LANGS[lang];

    // Simple bindings
    const binds = {
      monogram: DATA.meta.monogram,
      year: DATA.meta.year,
      summary: t(DATA.summary),
      role: t(DATA.role),
      location: t(DATA.location)
    };
    $$("[data-bind]").forEach((el) => {
      const key = el.dataset.bind;
      if (key in binds) el.textContent = binds[key];
    });
    $('[data-bind="name"]').innerHTML = DATA.name.map((n) => `<span>${esc(n)}</span>`).join(" ");

    // UI strings
    $$("[data-i18n]").forEach((el) => { el.textContent = t(DATA.ui[el.dataset.i18n]); });
    $$("[data-i18n-aria]").forEach((el) => { el.setAttribute("aria-label", t(DATA.ui[el.dataset.i18nAria])); });

    // CV download link follows the current language
    const cv = DATA.cv && (DATA.cv[lang] || DATA.cv.pt);
    $$("[data-cv]").forEach((a) => {
      if (!cv) { a.closest("div").hidden = true; return; }
      a.href = cv.file;
      a.setAttribute("download", cv.name);
    });

    // Lists
    $$("[data-list]").forEach((el) => {
      const key = el.dataset.list;
      const items = DATA[key] || [];
      el.innerHTML = items.map(templates[key]).join("");
    });

    // Language switch state
    $$("[data-lang]").forEach((btn) => {
      btn.setAttribute("aria-pressed", String(btn.dataset.lang === lang));
    });
  }

  function setLang(next) {
    if (next === lang || !(next in LANGS)) return;
    lang = next;
    storeLang(lang);

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) { render(); return; }

    document.body.classList.add("is-swapping");
    setTimeout(() => {
      render();
      requestAnimationFrame(() => document.body.classList.remove("is-swapping"));
    }, 180);
  }

  /* ---------- routing ---------------------------------------------------- */
  function currentRoute() {
    const m = location.hash.match(/^#\/([\w-]+)/);
    return m && m[1] in ROUTES ? m[1] : null;
  }

  function showRoute(route, { scroll = true } = {}) {
    $$("[data-page]").forEach((p) => { p.hidden = p.dataset.page !== route; });
    $$("[data-route]").forEach((a) => {
      if (a.dataset.route === route) a.setAttribute("aria-current", "page");
      else a.removeAttribute("aria-current");
    });
    $('[data-bind="kicker"]').textContent = ROUTES[route].kicker;
    document.title = `${ROUTES[route].kicker} — ${DATA.meta.siteTitle}`;
    if (scroll) scrollToPage(route);
  }

  // Smooth-scroll down to the page's section (CV grid / Out of Order).
  // Offset for the fixed header comes from `scroll-padding-top` in the CSS.
  function scrollToPage(route) {
    const page = $(`[data-page="${route}"]`);
    if (!page) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    page.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
  }

  window.addEventListener("hashchange", () => {
    const route = currentRoute();
    if (route) showRoute(route);
  });

  /* ---------- events ----------------------------------------------------- */
  document.addEventListener("click", (e) => {
    const langBtn = e.target.closest("[data-lang]");
    if (langBtn) { setLang(langBtn.dataset.lang); return; }

    // Menu links: clicking the active tab again should still scroll down.
    const navLink = e.target.closest("a[data-route]");
    if (navLink && currentRoute() === navLink.dataset.route) {
      e.preventDefault();
      scrollToPage(navLink.dataset.route);
      return;
    }

    // Monogram: go to Curriculum and back to the very top.
    const homeLink = e.target.closest(".monogram");
    if (homeLink) {
      e.preventDefault();
      if (currentRoute() !== DEFAULT_ROUTE) history.pushState(null, "", `#/${DEFAULT_ROUTE}`);
      showRoute(DEFAULT_ROUTE, { scroll: false });
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    // In-page anchors (#main) must not break the hash router.
    const anchor = e.target.closest('a[href="#main"]');
    if (anchor) {
      e.preventDefault();
      const main = $("#main");
      window.scrollTo({ top: 0 });
      main.focus({ preventScroll: true });
    }
  });

  /* ---------- boot ------------------------------------------------------- */
  render();
  showRoute(currentRoute() || DEFAULT_ROUTE, { scroll: false });

  // Animate skill bars once, after first paint.
  requestAnimationFrame(() => requestAnimationFrame(() => document.body.classList.add("is-ready")));
})();
