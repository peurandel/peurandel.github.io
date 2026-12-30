# `peurandel.github.io` — Suit Project Ecosystem Portal

> **Suit Project Ecosystem — Engineering Devlog, Public Architecture Docs & Interactive Module Explorer**
> Live site: **https://peurandel.github.io**

---

## Overview (개요)

This repository hosts the public GitHub Pages portal for the **Suit Project Ecosystem** (`Minecraft 26.3` · `Fabric` · `Kotlin 2.4` · `PostgreSQL 16 SSOT`).

- **Bilingual (KO / EN)** instant language switch + Dark/Light aerospace editorial theme.
- **Interactive 15-Module DAG Explorer** covering all 15 independent production Fabric JARs in `peurandel/suit`.
- **Engineering Devlog (`/posts/`)** with tag filters, instant search, and a zero-dependency scaffolding script.
- **Public Architecture Wiki (`/docs/`)** synchronized with the internal `docs/` wikis of the 6 private Suit repositories (strictly public-safe: zero secrets, internal IPs, or private ops credentials).

---

## Structure

```text
peurandel.github.io/
├── index.html                  # Home: Orbital hero, 6-repo ecosystem map, 15-module DAG explorer
├── posts/
│   ├── index.html              # Devlog archive with tag filters & search
│   └── *.html                  # Bilingual engineering articles
├── docs/
│   └── index.html              # Searchable public architecture docs / wiki hub
├── assets/
│   ├── css/style.css           # Deep Orbital Titanium & Light theme design system
│   ├── js/data.js              # Grounded Suit ecosystem & post metadata
│   ├── js/app.js               # Language/theme toggle, DAG inspector, filters & search
│   └── img/                    # Orbital hero artwork & geometric Suit emblem favicon
├── scripts/new-post.mjs        # CLI helper to scaffold new bilingual posts
└── .github/workflows/pages.yml # Automated GitHub Actions deployment to GitHub Pages
```

---

## Adding a New Post (새 포스트 추가)

```bash
node scripts/new-post.mjs \
  --slug my-new-topic \
  --title-ko "한국어 포스트 제목" \
  --title-en "English Post Title" \
  --tags "Architecture,Minecraft 26.3"
```

Then add the corresponding metadata entry to `assets/js/data.js` under `SUIT_DATA.posts` and push to `main` — GitHub Actions automatically deploys the update to `https://peurandel.github.io`.
