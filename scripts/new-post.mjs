#!/usr/bin/env node
/**
 * Zero-dependency bilingual post scaffolding CLI for prdSuit (peurandel.github.io).
 * Escapes all user-supplied values safely before writing HTML.
 *
 * Usage:
 *   node scripts/new-post.mjs --slug my-post --title-ko "한국어 제목" --title-en "English Title" --tags "Gameplay,Minecraft 26.3"
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, "..");

function escapeHtml(value) {
  return String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function parseArgs(argv) {
  const args = {};
  for (let i = 0; i < argv.length; i++) {
    const key = argv[i];
    if (key.startsWith("--")) {
      args[key.slice(2)] = argv[i + 1] ?? "";
      i++;
    }
  }
  return args;
}

const args = parseArgs(process.argv.slice(2));
const slug = (args.slug || "").trim().toLowerCase().replace(/[^a-z0-9-]/g, "");
const titleKo = escapeHtml(args["title-ko"] || "새 개발 일지");
const titleEn = escapeHtml(args["title-en"] || "New Devlog Post");
const rawDate = (args.date || new Date().toISOString().slice(0, 10)).trim();
const date = /^\d{4}-\d{2}-\d{2}$/.test(rawDate) ? rawDate : new Date().toISOString().slice(0, 10);
const parsedRead = Number(args.read || 5);
const readMin = Number.isFinite(parsedRead) && parsedRead > 0 ? Math.round(parsedRead) : 5;
const tags = (args.tags || "Gameplay")
  .split(",")
  .map((s) => s.trim())
  .filter(Boolean);

if (!slug) {
  console.error(
    'Usage: node scripts/new-post.mjs --slug <kebab-slug> --title-ko "..." --title-en "..." [--tags "Gameplay,Architecture"]'
  );
  process.exit(1);
}

const outPath = path.join(rootDir, "posts", `${slug}.html`);
if (fs.existsSync(outPath)) {
  console.error(`Post already exists: ${outPath}`);
  process.exit(1);
}

const tagBadges = tags.map((t) => `<span class="badge">${escapeHtml(t)}</span>`).join("\n          ");

const html = `<!DOCTYPE html>
<html lang="ko" data-lang="ko" data-theme="dark">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${titleKo} — prdSuit</title>
  <meta name="description" content="${titleEn}">
  <meta property="og:type" content="article">
  <meta property="og:site_name" content="prdSuit">
  <meta property="og:title" content="${titleKo}">
  <meta property="og:description" content="${titleEn}">
  <meta property="og:image" content="https://peurandel.github.io/assets/img/gameplay-mothership.jpg">
  <meta name="twitter:card" content="summary_large_image">
  <link rel="icon" type="image/svg+xml" href="../assets/img/favicon.svg">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;600&family=Space+Grotesk:wght@500;600;700&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard/dist/web/variable/pretendardvariable-dynamic-subset.min.css">
  <link rel="stylesheet" href="../assets/css/style.css">
</head>
<body>
  <header class="site-header">
    <div class="container nav-inner">
      <a class="brand" href="../index.html">
        <img src="../assets/img/favicon.svg" alt="prdSuit emblem">
        <span>prdSuit</span>
        <span class="brand-meta">Suit Project</span>
      </a>
      <nav id="primary-nav" class="nav-links" aria-label="Primary">
        <a href="../index.html"><span class="lang-ko">소개</span><span class="lang-en">Overview</span></a>
        <a href="index.html" class="active"><span class="lang-ko">개발 일지</span><span class="lang-en">Posts</span></a>
        <a href="../docs/index.html"><span class="lang-ko">위키</span><span class="lang-en">Docs</span></a>
        <a href="../stats.html"><span class="lang-ko">방문자</span><span class="lang-en">Stats</span></a>
        <a href="https://github.com/peurandel" target="_blank" rel="noopener">GitHub</a>
      </nav>
      <div class="nav-controls">
        <button id="lang-toggle" class="control-btn" type="button">EN</button>
        <button id="theme-toggle" class="control-btn" type="button">LIGHT</button>
      </div>
    </div>
  </header>

  <main>
    <article class="article-wrap">
      <a class="article-back" href="index.html">← <span class="lang-ko">목록으로</span><span class="lang-en">Back to Posts</span></a>
      <header class="article-header">
        <div class="post-meta" style="justify-content:flex-start;gap:1rem;">
          <time datetime="${date}">${date}</time>
          <span><span class="lang-ko">약 ${readMin}분</span><span class="lang-en">${readMin} min read</span></span>
          ${tagBadges}
        </div>
        <h1>
          <span class="lang-ko">${titleKo}</span>
          <span class="lang-en">${titleEn}</span>
        </h1>
      </header>
      <div class="article-body">
        <h2>
          <span class="lang-ko">1. 배경</span>
          <span class="lang-en">1. Context</span>
        </h2>
        <p class="lang-ko">여기에 한국어 본문을 작성하세요.</p>
        <p class="lang-en">Write the English body here.</p>
      </div>
    </article>
  </main>

  <footer class="site-footer">
    <div class="container footer-inner">
      <span>© 2026 prdSuit</span>
      <div class="footer-links">
        <a href="index.html">Posts</a>
        <a href="../docs/index.html">Docs</a>
        <a href="../stats.html">Stats</a>
        <a href="https://github.com/peurandel" target="_blank" rel="noopener">GitHub</a>
      </div>
    </div>
  </footer>

  <script src="../assets/js/data.js"></script>
  <script src="../assets/js/app.js"></script>
  <script src="../assets/js/visitor.js"></script>
</body>
</html>
`;

fs.writeFileSync(outPath, html, "utf8");
console.log(`Created ${path.relative(rootDir, outPath)}`);
console.log("Next step: register the post metadata entry in assets/js/data.js -> SUIT_DATA.posts (sorted automatically by date).");
