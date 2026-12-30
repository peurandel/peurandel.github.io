(() => {
  /* ==========================================================================
     prdSuit Visitor Counter & Optional GoatCounter Analytics Hook
     - Zero-signup live counter via Abacus (namespace: "prdsuit-site")
     - Uses KST (UTC+9) date keys so "Today" resets at midnight in Korea
     - Uses sessionStorage to avoid double-counting F5 refreshes in one tab
     - Optional: set GOATCOUNTER_CODE below (e.g. "prdsuit") for full dashboard
     ========================================================================== */
  const CONFIG = {
    apiBase: "https://abacus.jasoncameron.dev",
    namespace: "prdsuit-site",
    goatcounterCode: "", // Optional: fill in your free GoatCounter code (no domain)
  };

  function getKstDateString(offsetDays = 0) {
    const nowUtcMs = Date.now() + offsetDays * 86400000;
    const kstDate = new Date(nowUtcMs + 9 * 3600000);
    return kstDate.toISOString().slice(0, 10);
  }

  function getLang() {
    return document.documentElement.getAttribute("data-lang") || "ko";
  }

  function getBasePrefix() {
    return window.location.pathname.includes("/posts/") ||
      window.location.pathname.includes("/docs/")
      ? "../"
      : "";
  }

  function getPageKey() {
    const path = window.location.pathname;
    if (path.endsWith("/stats.html")) return "page-stats";
    if (path.includes("/docs/")) return "page-docs";
    if (path.includes("/posts/first-15-minutes-gameplay")) return "page-post-first15";
    if (path.includes("/posts/modular-15-jar-architecture")) return "page-post-15-jar";
    if (path.includes("/posts/mixin-governance-and-headless-gametest")) return "page-post-mixin";
    if (path.includes("/posts/suit-architect-voice-mcp-builder")) return "page-post-architect";
    if (path.includes("/posts/")) return "page-posts";
    return "page-home";
  }

  async function apiCall(action, key) {
    try {
      const res = await fetch(`${CONFIG.apiBase}/${action}/${CONFIG.namespace}/${key}`, {
        method: "GET",
        cache: "no-store",
      });
      if (res.status === 404) return 0;
      if (!res.ok) return null;
      const data = await res.json();
      return typeof data.value === "number" ? data.value : null;
    } catch {
      return null;
    }
  }

  function formatNumber(n) {
    return typeof n === "number" ? n.toLocaleString("en-US") : "—";
  }

  function loadGoatCounterIfConfigured() {
    if (!CONFIG.goatcounterCode) return;
    if (document.querySelector("script[data-goatcounter]")) return;
    const s = document.createElement("script");
    s.setAttribute("data-goatcounter", `https://${CONFIG.goatcounterCode}.goatcounter.com/count`);
    s.async = true;
    s.src = "//gc.zgo.at/count.js";
    document.head.appendChild(s);
  }

  function injectCompactCounter() {
    const footerInner = document.querySelector(".site-footer .footer-inner");
    if (!footerInner || document.getElementById("visitor-widget")) return;

    const base = getBasePrefix();
    const widget = document.createElement("a");
    widget.id = "visitor-widget";
    widget.className = "visitor-chip";
    widget.href = `${base}stats.html`;
    widget.setAttribute("aria-label", "방문자 기록 보기 / View visitor stats");
    widget.innerHTML = `
      <span class="visitor-dot" aria-hidden="true"></span>
      <span class="visitor-label">TODAY</span>
      <strong id="vc-today" class="visitor-num">—</strong>
      <span class="visitor-sep" aria-hidden="true">·</span>
      <span class="visitor-label">TOTAL</span>
      <strong id="vc-total" class="visitor-num">—</strong>
    `;

    const links = footerInner.querySelector(".footer-links");
    if (links) {
      footerInner.insertBefore(widget, links);
    } else {
      footerInner.appendChild(widget);
    }
  }

  async function recordAndDisplayCounts() {
    const todayStr = getKstDateString(0);
    const todayKey = `today-${todayStr}`;
    const totalKey = "total";
    const pageKey = getPageKey();
    const isStatsPage = pageKey === "page-stats";

    const visitFlag = `prdsuit-counted-${todayStr}`;
    const pageFlag = `prdsuit-counted-${todayStr}-${pageKey}`;

    const firstSiteVisitToday = !isStatsPage && !sessionStorage.getItem(visitFlag);
    const firstPageVisitToday = !isStatsPage && !sessionStorage.getItem(pageFlag);

    if (firstSiteVisitToday) sessionStorage.setItem(visitFlag, "1");
    if (firstPageVisitToday) sessionStorage.setItem(pageFlag, "1");

    const actionSite = firstSiteVisitToday ? "hit" : "get";
    const [todayVal, totalVal] = await Promise.all([
      apiCall(actionSite, todayKey),
      apiCall(actionSite, totalKey),
      firstPageVisitToday ? apiCall("hit", pageKey) : Promise.resolve(null),
    ]);

    const todayEl = document.getElementById("vc-today");
    const totalEl = document.getElementById("vc-total");
    if (todayEl) todayEl.textContent = formatNumber(todayVal);
    if (totalEl) totalEl.textContent = formatNumber(totalVal);

    const heroToday = document.getElementById("hero-vc-today");
    if (heroToday) heroToday.textContent = formatNumber(todayVal);

    if (isStatsPage) {
      renderStatsPage(todayVal, totalVal);
    }
  }

  async function renderStatsPage(todayVal, totalVal) {
    const lang = getLang();
    const summaryToday = document.getElementById("stats-today");
    const summaryTotal = document.getElementById("stats-total");
    const chartEl = document.getElementById("stats-chart");
    const tableBody = document.getElementById("stats-pages-body");
    const dateRangeEl = document.getElementById("stats-range");

    if (summaryToday) summaryToday.textContent = formatNumber(todayVal);
    if (summaryTotal) summaryTotal.textContent = formatNumber(totalVal);

    const days = [];
    for (let i = 6; i >= 0; i--) {
      days.push(getKstDateString(-i));
    }

    if (dateRangeEl) {
      dateRangeEl.textContent = `${days[0]} ~ ${days[days.length - 1]} (KST)`;
    }

    const pageDefs = [
      { key: "page-home", path: "/", labelKo: "메인 소개", labelEn: "Home Overview" },
      { key: "page-docs", path: "/docs/", labelKo: "쉬운 위키", labelEn: "Simple Wiki" },
      { key: "page-posts", path: "/posts/", labelKo: "개발 일지 목록", labelEn: "Devlog Archive" },
      {
        key: "page-post-first15",
        path: "/posts/first-15-minutes-gameplay.html",
        labelKo: "모드 없이 즐기는 첫 15분: 보급부터 슈트 조립까지",
        labelEn: "Your First 15 Minutes: From Supply to First Exosuit",
      },
      {
        key: "page-post-architect",
        path: "/posts/suit-architect-voice-mcp-builder.html",
        labelKo: "Suit Architect: 말로 설명하고 미리 보며 기지 짓기",
        labelEn: "Suit Architect: Voice & Preview 3D Builder",
      },
      {
        key: "page-post-15-jar",
        path: "/posts/modular-15-jar-architecture.html",
        labelKo: "왜 서버 하나를 15개 조각으로 나눴을까?",
        labelEn: "Why We Split One Server Into 15 Pieces",
      },
      {
        key: "page-post-mixin",
        path: "/posts/mixin-governance-and-headless-gametest.html",
        labelKo: "마인크래프트 원본은 최소한만 건드리고 7초 검사",
        labelEn: "Touching Less of Minecraft — 7s Real Server Test",
      },
    ];

    const [dailyValues, pageValues] = await Promise.all([
      Promise.all(days.map((d) => apiCall("get", `today-${d}`))),
      Promise.all(pageDefs.map((p) => apiCall("get", p.key))),
    ]);

    if (chartEl) {
      const nums = dailyValues.map((v) => (typeof v === "number" ? v : 0));
      const maxVal = Math.max(1, ...nums);
      chartEl.innerHTML = days
        .map((day, idx) => {
          const val = nums[idx];
          const pct = Math.max(val > 0 ? 8 : 2, Math.round((val / maxVal) * 100));
          const shortDate = day.slice(5).replace("-", "/");
          return `
            <div class="bar-col">
              <span class="bar-val">${typeof dailyValues[idx] === "number" ? val : "—"}</span>
              <div class="bar-track">
                <div class="bar-fill ${idx === days.length - 1 ? "bar-today" : ""}" style="height:${pct}%"></div>
              </div>
              <span class="bar-date">${shortDate}</span>
            </div>
          `;
        })
        .join("");
    }

    if (tableBody) {
      tableBody.innerHTML = pageDefs
        .map((p, idx) => {
          const count = pageValues[idx];
          return `
            <tr>
              <td><a href="${p.path.replace(/^\//, "") || "index.html"}">${lang === "ko" ? p.labelKo : p.labelEn}</a></td>
              <td><code>${p.path}</code></td>
              <td style="text-align:right;font-family:var(--font-mono);font-weight:600;">${formatNumber(count)}</td>
            </tr>
          `;
        })
        .join("");
    }
  }

  document.addEventListener("DOMContentLoaded", () => {
    injectCompactCounter();
    loadGoatCounterIfConfigured();
    recordAndDisplayCounts();

    document.addEventListener("suit:langchange", () => {
      if (getPageKey() === "page-stats") {
        const todayText = document.getElementById("stats-today")?.textContent;
        const totalText = document.getElementById("stats-total")?.textContent;
        const parseNum = (s) => {
          const n = Number((s || "").replace(/,/g, ""));
          return Number.isFinite(n) && s !== "—" ? n : null;
        };
        renderStatsPage(parseNum(todayText), parseNum(totalText));
      }
    });
  });
})();
