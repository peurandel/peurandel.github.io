(() => {
  const LANG_KEY = "suit-site-lang";
  const THEME_KEY = "suit-site-theme";

  function getLang() {
    return document.documentElement.getAttribute("data-lang") || "ko";
  }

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

    const postSearch = document.getElementById("post-search");
    if (postSearch) {
      postSearch.setAttribute("placeholder", normalized === "ko" ? "글 검색..." : "Search posts...");
    }
    const docsSearch = document.getElementById("docs-search");
    if (docsSearch) {
      docsSearch.setAttribute("placeholder", normalized === "ko" ? "위키 내용 찾기..." : "Search wiki...");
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
        applyLang(getLang() === "ko" ? "en" : "ko");
      });
    }

    const themeBtn = document.getElementById("theme-toggle");
    if (themeBtn) {
      themeBtn.addEventListener("click", () => {
        const current = document.documentElement.getAttribute("data-theme") || "dark";
        applyTheme(current === "dark" ? "light" : "dark");
      });
    }

    // Mobile hamburger drawer (<= 768px)
    const navLinks = document.querySelector(".nav-links");
    const navControls = document.querySelector(".nav-controls");
    if (navLinks && navControls && !document.getElementById("nav-menu-toggle")) {
      if (!navLinks.id) navLinks.id = "primary-nav";
      const menuBtn = document.createElement("button");
      menuBtn.id = "nav-menu-toggle";
      menuBtn.type = "button";
      menuBtn.className = "control-btn menu-toggle";
      menuBtn.setAttribute("aria-expanded", "false");
      menuBtn.setAttribute("aria-controls", navLinks.id);
      menuBtn.setAttribute("aria-label", "메뉴 열기 / Toggle navigation menu");
      menuBtn.textContent = "☰";
      navControls.appendChild(menuBtn);

      const closeMenu = () => {
        navLinks.classList.remove("is-open");
        menuBtn.setAttribute("aria-expanded", "false");
        menuBtn.textContent = "☰";
      };

      menuBtn.addEventListener("click", () => {
        const open = navLinks.classList.toggle("is-open");
        menuBtn.setAttribute("aria-expanded", open ? "true" : "false");
        menuBtn.textContent = open ? "✕" : "☰";
      });

      navLinks.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", closeMenu);
      });

      document.addEventListener("keydown", (e) => {
        if (e.key === "Escape") closeMenu();
      });
    }
  }

  /* ==========================================================================
     1. 6-Repo Engineering Cards
     ========================================================================== */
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
            <span class="badge ${repo.visibility === "Private" ? "badge-private" : "badge-public"}">${
          lang === "ko" ? (repo.visibility === "Private" ? "비공개" : "공개") : repo.visibility
        }</span>
          </div>
          <p class="repo-role">${lang === "ko" ? repo.roleKo : repo.roleEn}</p>
          <p class="repo-desc">${lang === "ko" ? repo.descKo : repo.descEn}</p>
          <div class="repo-meta">
            ${repo.tags.map((tag) => `<span>${lang === "ko" ? tag : enTags[tag] || tag}</span>`).join("<span>·</span>")}
          </div>
          <div>
            <a href="${repo.docAnchor}" style="font-family:var(--font-mono);font-size:0.78rem;">
              ${lang === "ko" ? "위키에서 자세히 보기 →" : "Read more in Wiki →"}
            </a>
          </div>
        </article>
      `
      )
      .join("");
  }

  /* ==========================================================================
     2. TRUE Interactive Visual DAG Explorer (SVG directed edges + highlighting)
     ========================================================================== */
  let activeTier = "All";
  let selectedModuleId = ":suit-exosuit";
  let hoveredModuleId = null;

  function computeAncestorsAndDescendants(targetId) {
    const edges = window.SUIT_DATA?.dagEdges || [];
    const upstream = new Set();
    const downstream = new Set();

    const upQueue = [targetId];
    while (upQueue.length) {
      const cur = upQueue.shift();
      for (const [src, dst] of edges) {
        if (dst === cur && !upstream.has(src)) {
          upstream.add(src);
          upQueue.push(src);
        }
      }
    }

    const downQueue = [targetId];
    while (downQueue.length) {
      const cur = downQueue.shift();
      for (const [src, dst] of edges) {
        if (src === cur && !downstream.has(dst)) {
          downstream.add(dst);
          downQueue.push(dst);
        }
      }
    }

    return { upstream, downstream };
  }

  function formatMeta(text, lang) {
    if (lang === "ko") return text;
    return text
      .replace(/DB 기록 (\d+)단계/g, "DB v$1")
      .replace(/연결 코드 (\d+)개/g, "$1 hooks")
      .replace(/^없음$/, "0 hooks");
  }

  function drawDagEdges() {
    const canvas = document.getElementById("dag-canvas");
    const svg = document.getElementById("dag-svg");
    if (!canvas || !svg || !window.SUIT_DATA) return;

    const focusId = hoveredModuleId || selectedModuleId;
    const { upstream, downstream } = computeAncestorsAndDescendants(focusId);

    const canvasRect = canvas.getBoundingClientRect();
    const width = canvas.scrollWidth;
    const height = canvas.scrollHeight;
    svg.setAttribute("viewBox", `0 0 ${width} ${height}`);

    const defs = `
      <defs>
        <marker id="arrow-default" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto-start-reverse">
          <path d="M 0 1.5 L 10 5 L 0 8.5 z" fill="currentColor" opacity="0.45"/>
        </marker>
        <marker id="arrow-up" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1.5 L 10 5 L 0 8.5 z" fill="#38bdf8"/>
        </marker>
        <marker id="arrow-down" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1.5 L 10 5 L 0 8.5 z" fill="#f59e0b"/>
        </marker>
      </defs>
    `;

    const paths = window.SUIT_DATA.dagEdges
      .map(([src, dst]) => {
        const srcEl = canvas.querySelector(`[data-module="${src}"]`);
        const dstEl = canvas.querySelector(`[data-module="${dst}"]`);
        if (!srcEl || !dstEl) return "";

        const sRect = srcEl.getBoundingClientRect();
        const dRect = dstEl.getBoundingClientRect();

        const sameCol = Math.abs(sRect.left - dRect.left) < 12;
        let pathD;
        if (sameCol) {
          const cx = sRect.left + sRect.width / 2 - canvasRect.left;
          const y1 = sRect.bottom - canvasRect.top;
          const y2 = dRect.top - canvasRect.top - 4;
          pathD = `M ${cx} ${y1} L ${cx} ${y2}`;
        } else {
          const x1 = sRect.right - canvasRect.left;
          const y1 = sRect.top + sRect.height / 2 - canvasRect.top;
          const x2 = dRect.left - canvasRect.left - 3;
          const y2 = dRect.top + dRect.height / 2 - canvasRect.top;
          const dx = Math.max(24, (x2 - x1) * 0.48);
          pathD = `M ${x1} ${y1} C ${x1 + dx} ${y1}, ${x2 - dx} ${y2}, ${x2} ${y2}`;
        }

        let cls = "dag-edge";
        let marker = "url(#arrow-default)";
        const isUpEdge =
          (dst === focusId && upstream.has(src)) || (upstream.has(dst) && upstream.has(src));
        const isDownEdge =
          (src === focusId && downstream.has(dst)) || (downstream.has(src) && downstream.has(dst));

        if (isUpEdge) {
          cls += " is-upstream";
          marker = "url(#arrow-up)";
        } else if (isDownEdge) {
          cls += " is-downstream";
          marker = "url(#arrow-down)";
        } else {
          cls += " is-dim";
        }

        return `<path class="${cls}" d="${pathD}" marker-end="${marker}" />`;
      })
      .join("");

    svg.innerHTML = defs + paths;
  }

  function applyDagHighlights() {
    const canvas = document.getElementById("dag-canvas");
    if (!canvas || !window.SUIT_DATA) return;
    const focusId = hoveredModuleId || selectedModuleId;
    const { upstream, downstream } = computeAncestorsAndDescendants(focusId);

    canvas.querySelectorAll(".dag-node").forEach((el) => {
      const id = el.getAttribute("data-module");
      const tier = el.getAttribute("data-tier");
      el.classList.remove("is-selected", "is-upstream", "is-downstream", "is-dim");

      const tierMatch = activeTier === "All" || tier === activeTier;
      if (id === focusId) {
        el.classList.add("is-selected");
      } else if (upstream.has(id)) {
        el.classList.add("is-upstream");
      } else if (downstream.has(id)) {
        el.classList.add("is-downstream");
      } else if (!tierMatch || focusId) {
        el.classList.add("is-dim");
      }

      if (activeTier !== "All" && !tierMatch && id !== focusId) {
        el.classList.add("is-dim");
      }
    });

    drawDagEdges();
  }

  function renderDagInspector() {
    const inspector = document.getElementById("module-inspector");
    if (!inspector || !window.SUIT_DATA) return;

    const lang = getLang();
    const current = window.SUIT_DATA.modules.find((m) => m.id === selectedModuleId);
    if (!current) return;

    const { upstream, downstream } = computeAncestorsAndDescendants(current.id);
    const tierLabel = (tier) =>
      lang !== "ko" ? tier : tier === "Core" ? "핵심 바닥" : tier === "Service" ? "주요 서비스" : "확장 콘텐츠";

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

    const upText =
      upstream.size > 0
        ? Array.from(upstream).join(", ")
        : lang === "ko"
        ? "없음 (가장 아래 핵심 토대)"
        : "None (Root platform)";
    const downText =
      downstream.size > 0
        ? Array.from(downstream).join(", ")
        : lang === "ko"
        ? "없음 (최종 기능 모듈)"
        : "None (Leaf feature module)";

    inspector.innerHTML = `
      <div class="inspector-grid">
        <div>
          <div class="inspector-header">
            <h3 class="inspector-title">${current.id}</h3>
            <span class="badge badge-tier">${tierLabel(current.tier)}</span>
            <span class="badge">${formatMeta(current.flyway, lang)} · ${formatMeta(current.mixins, lang)}</span>
          </div>
          <p class="inspector-summary">${lang === "ko" ? current.summaryKo : current.summaryEn}</p>
        </div>
        <dl class="inspector-kv">
          <dt>${lang === "ko" ? "필요한 모듈" : "Depends On"}</dt>
          <dd style="color:var(--accent-primary);">${upText}</dd>
          <dt>${lang === "ko" ? "영향 받는 모듈" : "Used By"}</dt>
          <dd style="color:var(--accent-secondary);">${downText}</dd>
          <dt>${lang === "ko" ? "서버 안전" : "Boot Safety"}</dt>
          <dd>${policyText}</dd>
          <dt>${lang === "ko" ? "명령어" : "Commands"}</dt>
          <dd>${current.commands}</dd>
        </dl>
      </div>
    `;
  }

  function renderDagGraph() {
    const canvas = document.getElementById("dag-canvas");
    if (!canvas || !window.SUIT_DATA) return;
    const lang = getLang();

    const colsHtml = window.SUIT_DATA.dagColumns
      .map((colDef) => {
        const colModules = window.SUIT_DATA.modules.filter((m) => m.col === colDef.col);
        return `
          <div class="dag-col">
            <div class="dag-col-label">${lang === "ko" ? colDef.labelKo : colDef.labelEn}</div>
            ${colModules
              .map(
                (m) => `
              <button type="button" class="dag-node" data-module="${m.id}" data-tier="${m.tier}" aria-pressed="${
                  m.id === selectedModuleId ? "true" : "false"
                }">
                <span class="dag-node-name">${m.id}</span>
                <span class="dag-node-meta">${lang === "ko" ? m.shortKo : m.shortEn}</span>
              </button>
            `
              )
              .join("")}
          </div>
        `;
      })
      .join("");

    canvas.innerHTML = `<svg id="dag-svg" class="dag-svg" aria-hidden="true"></svg>${colsHtml}`;

    canvas.querySelectorAll(".dag-node").forEach((btn) => {
      btn.addEventListener("click", () => {
        selectedModuleId = btn.getAttribute("data-module");
        canvas.querySelectorAll(".dag-node").forEach((b) => {
          b.setAttribute("aria-pressed", b === btn ? "true" : "false");
        });
        applyDagHighlights();
        renderDagInspector();
      });

      btn.addEventListener("mouseenter", () => {
        hoveredModuleId = btn.getAttribute("data-module");
        applyDagHighlights();
      });

      btn.addEventListener("mouseleave", () => {
        hoveredModuleId = null;
        applyDagHighlights();
      });
    });

    requestAnimationFrame(() => {
      applyDagHighlights();
      renderDagInspector();
    });
  }

  function bindDagTabs() {
    const tabs = document.querySelectorAll("[data-dag-tier]");
    if (!tabs.length) return;
    tabs.forEach((tab) => {
      tab.addEventListener("click", () => {
        activeTier = tab.getAttribute("data-dag-tier");
        tabs.forEach((t) => {
          const active = t === tab;
          t.classList.toggle("active", active);
          t.setAttribute("aria-selected", active ? "true" : "false");
        });

        // If current selected module isn't in the chosen tier, pick the first module in that tier
        if (activeTier !== "All" && window.SUIT_DATA) {
          const cur = window.SUIT_DATA.modules.find((m) => m.id === selectedModuleId);
          if (!cur || cur.tier !== activeTier) {
            const first = window.SUIT_DATA.modules.find((m) => m.tier === activeTier);
            if (first) selectedModuleId = first.id;
          }
        }
        applyDagHighlights();
        renderDagInspector();
      });
    });

    window.addEventListener("resize", () => {
      requestAnimationFrame(drawDagEdges);
    });
  }

  /* ==========================================================================
     3. Devlog Posts (Always sorted newest-first + Full KO/EN i18n)
     ========================================================================== */
  let activeTag = "All";
  let postQuery = "";

  function localizeTag(tag, lang) {
    const map = window.SUIT_DATA?.tagLabels || {};
    if (map[tag]) return lang === "ko" ? map[tag].ko : map[tag].en;
    return tag;
  }

  function renderPostFilterLabels() {
    const lang = getLang();
    document.querySelectorAll("[data-post-tag]").forEach((btn) => {
      const tag = btn.getAttribute("data-post-tag");
      btn.textContent = localizeTag(tag, lang);
    });
  }

  function renderPosts() {
    const grid = document.getElementById("posts-grid");
    if (!grid || !window.SUIT_DATA) return;

    const lang = getLang();
    const isArchive = grid.getAttribute("data-posts-mode") === "archive";
    const basePrefix = isArchive ? "" : "posts/";

    // Always sort newest-first by ISO date string
    const sorted = [...window.SUIT_DATA.posts].sort((a, b) => b.date.localeCompare(a.date));

    const filtered = sorted.filter((p) => {
      const matchTag = activeTag === "All" || p.tags.includes(activeTag);
      const q = postQuery.trim().toLowerCase();
      if (!q) return matchTag;
      const haystack = `${p.titleKo} ${p.titleEn} ${p.excerptKo} ${p.excerptEn} ${p.tags.join(" ")}`.toLowerCase();
      return matchTag && haystack.includes(q);
    });

    if (!filtered.length) {
      grid.innerHTML = `
        <div class="empty-state" style="grid-column:1/-1;">
          <p>${lang === "ko" ? "검색 조건에 맞는 글이 없습니다." : "No posts match your current filter."}</p>
          <button type="button" class="control-btn" id="reset-post-filter">
            ${lang === "ko" ? "필터 초기화" : "Reset filters"}
          </button>
        </div>
      `;
      const resetBtn = document.getElementById("reset-post-filter");
      if (resetBtn) {
        resetBtn.addEventListener("click", () => {
          activeTag = "All";
          postQuery = "";
          const search = document.getElementById("post-search");
          if (search) search.value = "";
          document.querySelectorAll("[data-post-tag]").forEach((b) => {
            const isAll = b.getAttribute("data-post-tag") === "All";
            b.classList.toggle("active", isAll);
            b.setAttribute("aria-selected", isAll ? "true" : "false");
          });
          renderPosts();
        });
      }
      return;
    }

    grid.innerHTML = filtered
      .map(
        (p) => `
        <a class="post-card" href="${basePrefix}${p.slug}.html">
          <div class="post-meta">
            <time datetime="${p.date}">${p.date}</time>
            <span>${lang === "ko" ? `약 ${p.readMin}분` : `${p.readMin} min read`}</span>
          </div>
          <h3 class="post-title">${lang === "ko" ? p.titleKo : p.titleEn}</h3>
          <p class="post-excerpt">${lang === "ko" ? p.excerptKo : p.excerptEn}</p>
          <div class="tag-row">
            ${p.tags.map((tag) => `<span class="badge">${localizeTag(tag, lang)}</span>`).join("")}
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
        tagButtons.forEach((b) => {
          const active = b === btn;
          b.classList.toggle("active", active);
          b.setAttribute("aria-selected", active ? "true" : "false");
        });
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

  /* ==========================================================================
     4. Wiki 4-Track Filter + Search with Empty State
     ========================================================================== */
  let activeWikiTrack = "all";

  function applyWikiFilters() {
    const sections = Array.from(document.querySelectorAll(".docs-section"));
    if (!sections.length) return;

    const search = document.getElementById("docs-search");
    const q = (search ? search.value : "").trim().toLowerCase();
    let visibleCount = 0;

    sections.forEach((sec) => {
      const track = sec.getAttribute("data-track") || "all";
      const trackOk = activeWikiTrack === "all" || track === activeWikiTrack;
      const queryOk = !q || sec.textContent.toLowerCase().includes(q);
      const show = trackOk && queryOk;
      sec.style.display = show ? "" : "none";
      if (show) visibleCount++;
    });

    const emptyEl = document.getElementById("docs-empty");
    if (emptyEl) {
      emptyEl.style.display = visibleCount === 0 ? "" : "none";
    }
  }

  function bindWikiControls() {
    const search = document.getElementById("docs-search");
    const trackTabs = document.querySelectorAll("[data-wiki-track]");
    const resetBtn = document.getElementById("docs-reset-search");

    if (search) {
      search.addEventListener("input", applyWikiFilters);
    }

    trackTabs.forEach((tab) => {
      tab.addEventListener("click", () => {
        activeWikiTrack = tab.getAttribute("data-wiki-track");
        trackTabs.forEach((t) => {
          const active = t === tab;
          t.classList.toggle("active", active);
          t.setAttribute("aria-selected", active ? "true" : "false");
        });
        applyWikiFilters();
      });
    });

    // If user clicks a sidebar link to an anchor hidden by a track tab, switch back to "all"
    document.querySelectorAll(".docs-nav-list a[href^='#']").forEach((link) => {
      link.addEventListener("click", () => {
        if (activeWikiTrack !== "all") {
          activeWikiTrack = "all";
          trackTabs.forEach((t) => {
            const isAll = t.getAttribute("data-wiki-track") === "all";
            t.classList.toggle("active", isAll);
            t.setAttribute("aria-selected", isAll ? "true" : "false");
          });
          applyWikiFilters();
        }
      });
    });

    if (resetBtn) {
      resetBtn.addEventListener("click", () => {
        if (search) search.value = "";
        activeWikiTrack = "all";
        trackTabs.forEach((t) => {
          const isAll = t.getAttribute("data-wiki-track") === "all";
          t.classList.toggle("active", isAll);
          t.setAttribute("aria-selected", isAll ? "true" : "false");
        });
        applyWikiFilters();
      });
    }
  }

  document.addEventListener("DOMContentLoaded", () => {
    initPreferences();
    bindHeaderControls();
    bindDagTabs();
    bindPostControls();
    bindWikiControls();
    renderRepos();
    renderDagGraph();
    renderPostFilterLabels();
    renderPosts();
    applyWikiFilters();

    document.addEventListener("suit:langchange", () => {
      renderRepos();
      renderDagGraph();
      renderPostFilterLabels();
      renderPosts();
    });
  });
})();
