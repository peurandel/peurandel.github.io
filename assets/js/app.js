(() => {
  const LANG_KEY = "suit-site-lang";
  const THEME_KEY = "suit-site-theme";

  function initPreferences() {
    const savedLang = localStorage.getItem(LANG_KEY);
    const defaultLang =
      savedLang || ((navigator.language || "").toLowerCase().startsWith("ko") ? "ko" : "en");
    applyLang(defaultLang);

    const savedTheme = localStorage.getItem(THEME_KEY);
    const defaultTheme =
      savedTheme ||
      (window.matchMedia && window.matchMedia("(prefers-color-scheme: light)").matches
        ? "light"
        : "dark");
    applyTheme(defaultTheme);
  }

  function applyLang(lang) {
    const normalized = lang === "en" ? "en" : "ko";
    document.documentElement.setAttribute("data-lang", normalized);
    document.documentElement.setAttribute("lang", normalized);
    localStorage.setItem(LANG_KEY, normalized);

    const btn = document.getElementById("lang-toggle");
    if (btn) {
      btn.textContent = normalized === "ko" ? "EN" : "KO";
      btn.setAttribute(
        "aria-label",
        normalized === "ko" ? "Switch to English" : "한국어로 전환"
      );
    }

    document.dispatchEvent(new CustomEvent("suit:langchange", { detail: { lang: normalized } }));
  }

  function applyTheme(theme) {
    const normalized = theme === "light" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", normalized);
    localStorage.setItem(THEME_KEY, normalized);

    const btn = document.getElementById("theme-toggle");
    if (btn) {
      btn.textContent = normalized === "dark" ? "LIGHT" : "DARK";
      btn.setAttribute(
        "aria-label",
        normalized === "dark" ? "Switch to light theme" : "Switch to dark theme"
      );
    }
  }

  function bindHeaderControls() {
    const langBtn = document.getElementById("lang-toggle");
    if (langBtn) {
      langBtn.addEventListener("click", () => {
        const current = document.documentElement.getAttribute("data-lang") || "ko";
        applyLang(current === "ko" ? "en" : "ko");
      });
    }

    const themeBtn = document.getElementById("theme-toggle");
    if (themeBtn) {
      themeBtn.addEventListener("click", () => {
        const current = document.documentElement.getAttribute("data-theme") || "dark";
        applyTheme(current === "dark" ? "light" : "dark");
      });
    }
  }

  function getLang() {
    return document.documentElement.getAttribute("data-lang") || "ko";
  }

  /* Home: 6-Repo Ecosystem Cards */
  function renderRepos() {
    const container = document.getElementById("ecosystem-grid");
    if (!container || !window.SUIT_DATA) return;
    const lang = getLang();

    container.innerHTML = window.SUIT_DATA.repos
      .map(
        (repo) => `
        <article class="repo-card">
          <div class="repo-card-top">
            <span class="repo-name">peurandel/${repo.name}</span>
            <span class="badge ${repo.visibility === "Private" ? "badge-private" : "badge-public"}">${repo.visibility}</span>
          </div>
          <p class="repo-role">${lang === "ko" ? repo.roleKo : repo.roleEn}</p>
          <p class="repo-desc">${lang === "ko" ? repo.descKo : repo.descEn}</p>
          <div class="repo-meta">
            ${repo.tags.map((tag) => `<span>${tag}</span>`).join("<span>·</span>")}
          </div>
          <div>
            <a href="${repo.docAnchor}" style="font-family:var(--font-mono);font-size:0.78rem;">
              ${lang === "ko" ? "아키텍처 문서 보기 →" : "Read architecture docs →"}
            </a>
          </div>
        </article>
      `
      )
      .join("");
  }

  /* Home: Interactive 15-Module DAG Explorer */
  let activeTier = "All";
  let selectedModuleId = ":suit-core";

  function renderDagExplorer() {
    const grid = document.getElementById("module-grid");
    const inspector = document.getElementById("module-inspector");
    if (!grid || !inspector || !window.SUIT_DATA) return;

    const lang = getLang();
    const modules = window.SUIT_DATA.modules.filter(
      (m) => activeTier === "All" || m.tier === activeTier
    );

    if (!modules.some((m) => m.id === selectedModuleId) && modules.length > 0) {
      selectedModuleId = modules[0].id;
    }

    grid.innerHTML = modules
      .map(
        (m) => `
        <button type="button" class="module-node ${m.id === selectedModuleId ? "selected" : ""}" data-module="${m.id}">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:0.5rem;">
            <span class="module-node-name">${m.id}</span>
            <span class="badge badge-tier">${m.tier}</span>
          </div>
          <span class="module-node-sub">${m.flyway} · ${m.mixins}</span>
        </button>
      `
      )
      .join("");

    grid.querySelectorAll(".module-node").forEach((btn) => {
      btn.addEventListener("click", () => {
        selectedModuleId = btn.getAttribute("data-module");
        renderDagExplorer();
      });
    });

    const current = window.SUIT_DATA.modules.find((m) => m.id === selectedModuleId);
    if (current) {
      inspector.innerHTML = `
        <div class="inspector-header">
          <h3 class="inspector-title">${current.id}</h3>
          <span class="badge badge-tier">${current.tier} JAR</span>
        </div>
        <p class="inspector-summary">${lang === "ko" ? current.summaryKo : current.summaryEn}</p>
        <dl class="inspector-kv">
          <dt>${lang === "ko" ? "PROD 정책" : "PROD Policy"}</dt>
          <dd>${current.failClosed === "Always" ? "Fail-Closed (Always)" : current.failClosed === "Conditional" ? "Fail-Closed (Feature-Gated)" : "Optional Module"}</dd>
          <dt>Flyway</dt>
          <dd>${current.flyway} (+rollback)</dd>
          <dt>Mixins</dt>
          <dd>${current.mixins}</dd>
          <dt>${lang === "ko" ? "의존 모듈" : "Depends On"}</dt>
          <dd>${current.depends}</dd>
          <dt>${lang === "ko" ? "주요 명령" : "Commands"}</dt>
          <dd>${current.commands}</dd>
        </dl>
      `;
    }
  }

  function bindDagTabs() {
    const tabs = document.querySelectorAll("[data-dag-tier]");
    if (!tabs.length) return;
    tabs.forEach((tab) => {
      tab.addEventListener("click", () => {
        activeTier = tab.getAttribute("data-dag-tier");
        tabs.forEach((t) => t.classList.toggle("active", t === tab));
        renderDagExplorer();
      });
    });
  }

  /* Home & Posts Archive: Render Post Cards */
  let activeTag = "All";
  let postQuery = "";

  function renderPosts() {
    const grid = document.getElementById("posts-grid");
    if (!grid || !window.SUIT_DATA) return;

    const lang = getLang();
    const isArchive = grid.getAttribute("data-posts-mode") === "archive";
    const basePrefix = isArchive ? "" : "posts/";

    const filtered = window.SUIT_DATA.posts.filter((p) => {
      const matchTag = activeTag === "All" || p.tags.includes(activeTag);
      const q = postQuery.trim().toLowerCase();
      if (!q) return matchTag;
      const haystack = `${p.titleKo} ${p.titleEn} ${p.excerptKo} ${p.excerptEn} ${p.tags.join(" ")}`.toLowerCase();
      return matchTag && haystack.includes(q);
    });

    if (!filtered.length) {
      grid.innerHTML = `<p style="color:var(--text-secondary);grid-column:1/-1;">${
        lang === "ko" ? "조건에 맞는 포스트가 없습니다." : "No posts match your current filter."
      }</p>`;
      return;
    }

    grid.innerHTML = filtered
      .map(
        (p) => `
        <a class="post-card" href="${basePrefix}${p.slug}.html">
          <div class="post-meta">
            <time datetime="${p.date}">${p.date}</time>
            <span>${p.readMin} min read</span>
          </div>
          <h3 class="post-title">${lang === "ko" ? p.titleKo : p.titleEn}</h3>
          <p class="post-excerpt">${lang === "ko" ? p.excerptKo : p.excerptEn}</p>
          <div class="tag-row">
            ${p.tags.map((tag) => `<span class="badge">${tag}</span>`).join("")}
          </div>
        </a>
      `
      )
      .join("");
  }

  function bindPostControls() {
    const tagButtons = document.querySelectorAll("[data-post-tag]");
    tagButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        activeTag = btn.getAttribute("data-post-tag");
        tagButtons.forEach((b) => b.classList.toggle("active", b === btn));
        renderPosts();
      });
    });

    const search = document.getElementById("post-search");
    if (search) {
      search.addEventListener("input", (e) => {
        postQuery = e.target.value;
        renderPosts();
      });
    }
  }

  /* Docs Wiki: Instant Client-Side Search */
  function bindDocsSearch() {
    const search = document.getElementById("docs-search");
    if (!search) return;
    const sections = Array.from(document.querySelectorAll(".docs-section"));

    search.addEventListener("input", (e) => {
      const q = e.target.value.trim().toLowerCase();
      sections.forEach((sec) => {
        const text = sec.textContent.toLowerCase();
        sec.style.display = !q || text.includes(q) ? "" : "none";
      });
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    initPreferences();
    bindHeaderControls();
    bindDagTabs();
    bindPostControls();
    bindDocsSearch();
    renderRepos();
    renderDagExplorer();
    renderPosts();

    document.addEventListener("suit:langchange", () => {
      renderRepos();
      renderDagExplorer();
      renderPosts();
    });
  });
})();
