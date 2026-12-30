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
    const enTags = {
      "15개 모듈": "15 Modules",
      "58+58 DB 복구": "58+58 DB Scripts",
      "544 테스트": "544 Tests",
      "원본 무수정": "Zero JiJ",
      "AI 음성": "Voice AI",
      "3D 미리보기": "3D Ghost",
      "30단계 취소": "30-Step Undo",
      "클라이언트 전용": "Client-Only",
      "24종 검사": "24 Scenarios",
      "2인 동시 테스트": "2P Sync",
      "F9 정지": "F9 Panic",
      "읽기 전용": "Read-Only",
      "개인정보 가림": "PII Masking",
      "일일 브리핑": "Daily Briefing",
      "디스코드": "Discord",
      "운영 철학": "Philosophy",
      "서버 사양": "Infra Spec",
      "런칭 계획": "Launch Plan",
      "문서 본부": "Docs HQ",
      "18개 스킬": "18 Skills",
      "9개 도구": "9 CLIs",
      "자동 복구": "Auto-RC",
    };

    container.innerHTML = window.SUIT_DATA.repos
      .map(
        (repo) => `
        <article class="repo-card">
          <div class="repo-card-top">
            <span class="repo-name">prdSuit / ${repo.name}</span>
            <span class="badge ${repo.visibility === "Private" ? "badge-private" : "badge-public"}">${repo.visibility}</span>
          </div>
          <p class="repo-role">${lang === "ko" ? repo.roleKo : repo.roleEn}</p>
          <p class="repo-desc">${lang === "ko" ? repo.descKo : repo.descEn}</p>
          <div class="repo-meta">
            ${repo.tags.map((tag) => `<span>${lang === "ko" ? tag : enTags[tag] || tag}</span>`).join("<span>·</span>")}
          </div>
          <div>
            <a href="${repo.docAnchor}" style="font-family:var(--font-mono);font-size:0.78rem;">
              ${lang === "ko" ? "쉽게 쓴 설명 보기 →" : "Read the simple guide →"}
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
    const tierLabel = (tier) => {
      if (lang !== "ko") return tier;
      return tier === "Core" ? "핵심" : tier === "Service" ? "서비스" : "확장";
    };
    const modules = window.SUIT_DATA.modules.filter(
      (m) => activeTier === "All" || m.tier === activeTier
    );

    if (!modules.some((m) => m.id === selectedModuleId) && modules.length > 0) {
      selectedModuleId = modules[0].id;
    }

    const formatMeta = (text) => {
      if (lang === "ko") return text;
      return text
        .replace(/DB 기록 (\d+)단계/g, "DB v$1")
        .replace(/연결 코드 (\d+)개/g, "$1 hooks")
        .replace(/^없음$/, "0 hooks")
        .replace("없음 (가장 아래 핵심 토대)", "None (Root core layer)");
    };

    grid.innerHTML = modules
      .map(
        (m) => `
        <button type="button" class="module-node ${m.id === selectedModuleId ? "selected" : ""}" data-module="${m.id}">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:0.5rem;">
            <span class="module-node-name">${m.id}</span>
            <span class="badge badge-tier">${tierLabel(m.tier)}</span>
          </div>
          <span class="module-node-sub">${formatMeta(m.flyway)} · ${formatMeta(m.mixins)}</span>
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
      const policyText =
        lang === "ko"
          ? current.failClosed === "Always"
            ? "필수 (문제 있으면 서버 열기 중단)"
            : current.failClosed === "Conditional"
            ? "조건부 필수 (기능 켤 때만 검사)"
            : "선택 (없어도 핵심 서버 동작)"
          : current.failClosed === "Always"
          ? "Required (blocks boot if broken)"
          : current.failClosed === "Conditional"
          ? "Required only when enabled"
          : "Optional module";

      inspector.innerHTML = `
        <div class="inspector-header">
          <h3 class="inspector-title">${current.id}</h3>
          <span class="badge badge-tier">${tierLabel(current.tier)}</span>
        </div>
        <p class="inspector-summary">${lang === "ko" ? current.summaryKo : current.summaryEn}</p>
        <dl class="inspector-kv">
          <dt>${lang === "ko" ? "서버 안전" : "Boot Safety"}</dt>
          <dd>${policyText}</dd>
          <dt>${lang === "ko" ? "DB 기록" : "DB History"}</dt>
          <dd>${formatMeta(current.flyway)}</dd>
          <dt>${lang === "ko" ? "원본 연결" : "Game Hooks"}</dt>
          <dd>${formatMeta(current.mixins)}</dd>
          <dt>${lang === "ko" ? "필요한 모듈" : "Needs"}</dt>
          <dd>${formatMeta(current.depends)}</dd>
          <dt>${lang === "ko" ? "명령어" : "Commands"}</dt>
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
