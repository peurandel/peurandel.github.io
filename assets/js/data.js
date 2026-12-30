/* Grounded Suit Project Ecosystem Dataset (verified against suit/STRUCTURE.md & sibling READMEs) */
window.SUIT_DATA = {
  repos: [
    {
      name: "suit",
      visibility: "Private",
      roleKo: "핵심 플랫폼 · 15모듈 독립 Fabric JAR",
      roleEn: "Core Platform · 15 Modular Fabric JARs",
      descKo:
        "Minecraft 26.3 + Kotlin 2.4.21 + PostgreSQL 16 SSOT 기반 우주 SF 서버 플랫폼. Zanzibar ReBAC, 바자/경매, SF 탄도 전투 v2, 외골격 슈트, 보호구역 플라즈마 방어막, 모선 의회 및 행성 궤도 보안을 15개 독립 JAR로 분리했습니다.",
      descEn:
        "Space sci-fi server-side Minecraft 26.3 platform powered by Kotlin 2.4.21 and PostgreSQL 16 SSOT. Splits Zanzibar ReBAC, Bazaar/Auction, ballistic combat v2, Exosuits, 3D plasma shields, Mothership Council, and orbital security across 15 zero-split-package JARs.",
      tags: ["MC 26.3", "15 JARs", "58 Migrations", "544 Tests"],
      docAnchor: "docs/index.html#suit-platform",
    },
    {
      name: "suit-architect",
      visibility: "Private",
      roleKo: "AI 보이스·비전 & 로컬 MCP 3D 건축 워크스페이스",
      roleEn: "Voice/Vision AI & Local MCP 3D Builder",
      descKo:
        "Axiom 스타일 3D 고스트/기즈모/브러시 편집기, Gemini Live / OpenAI Realtime 실시간 Barge-in 음성·비전 빌더, 127.0.0.1 베어러 토큰 MCP 브리지, MSPT>35ms 적응형 서버 브리지를 비 Jar-in-Jar 구조로 제공합니다.",
      descEn:
        "Axiom-inspired 3D ghost/gizmo/brush workspace with Gemini Live & OpenAI Realtime barge-in voice/vision building, a loopback bearer-token MCP bridge, and an optional MSPT-throttled server bridge with zero Jar-in-Jar intrusion.",
      tags: ["Zero JiJ", "Gemini Live", "MCP", "30-Step Undo"],
      docAnchor: "docs/index.html#tooling-architect",
    },
    {
      name: "suit-debugger",
      visibility: "Private",
      roleKo: "클라이언트 전용 패킷 조작 & CBT 자동 검증기",
      roleEn: "Client-Only Packet & CBT Verification Mod",
      descKo:
        "무수정 프로덕션 Suit 서버의 프로토콜 경계와 동시성을 검증하는 클라이언트 전용 모드. DISARMED 기본 안전장치, F9 패닉 해제, 4대 도메인 24종 CBT 시나리오, 2P TCP 배리어 동기화를 지원합니다.",
      descEn:
        "Pure client-side Fabric mod for testing unmodified production Suit servers. Features DISARMED-by-default arming, F9 panic kill, 24 CBT scenarios across 4 domains, packet pipeline fault injection, and 2-client TCP barrier sync.",
      tags: ["Client-Only", "24 Scenarios", "TCP Sync", "Java Mixin"],
      docAnchor: "docs/index.html#tooling-debugger",
    },
    {
      name: "ops-agents",
      visibility: "Private",
      roleKo: "Phase 0+1 읽기·감사·리포트 전용 운영 사이드카",
      roleEn: "Read-Only Ops & Chat Audit Sidecar",
      descKo:
        "Suit 서버 코드를 건드리지 않고 루프백 Prometheus, 4채널 JSONL 채팅 감사(PII 사전 마스킹 + SQLite FTS5), 읽기 전용 PostgreSQL 카나리, Discord 운영 비서를 수행합니다.",
      descEn:
        "Independent TypeScript sidecar performing loopback Prometheus polling, 4-channel JSONL chat auditing with PII pre-masking and SQLite FTS5, read-only PostgreSQL canary/drift checks, and Discord ops briefings.",
      tags: ["TypeScript", "Read-Only", "PII Masking", "FTS5"],
      docAnchor: "docs/index.html#tooling-ops",
    },
    {
      name: "suit-hq",
      visibility: "Private",
      roleKo: "비코드 운영 철학 · 2계층 법률 · 런칭 기획 본부",
      roleEn: "Governance, Infra & Launch HQ (Non-Code SSOT)",
      descKo:
        "서버 운영 철학, 2계층 법률 체계, CBT/동접 200명 인프라 사양, 모드팩 호환성, 커뮤니티 설계, 밸런싱 백로그를 코드 저장소와 분리해 관리하는 비코드 SSOT입니다.",
      descEn:
        "Non-code SSOT separating server philosophy, two-tier law, CBT/200-CCU infrastructure benchmarks, modpack compatibility, community architecture, and balancing backlogs from runtime code.",
      tags: ["Governance", "Infra Spec", "Roadmap", "Non-Code SSOT"],
      docAnchor: "docs/index.html#ecosystem",
    },
    {
      name: "agy-dev-kit",
      visibility: "Private",
      roleKo: "공유 에이전트 스킬 · 3단 라우팅 · 제로토큰 툴킷",
      roleEn: "Shared Agent Skills & Zero-Token Dev Kit",
      descKo:
        "모듈형 pstack / ponytail 상호 배타 모드, context-saver(agy-map/agy-ctx), memory-bank(agy-mem), 자동 압축 복구(/rc) 및 토큰 감사(/tokens) CLI 9종을 여러 환경에서 공유합니다.",
      descEn:
        "Shared workspace engineering kit providing mutually exclusive pstack & ponytail workflows, FTS5 context offloading, Git-friendly epistemic memory, and zero-token recovery/audit CLIs across cloud and local workstations.",
      tags: ["18 Skills", "9 CLI Shims", "Auto-RC", "MIT"],
      docAnchor: "docs/index.html#tooling-kit",
    },
  ],

  modules: [
    {
      id: ":suit-core",
      tier: "Core",
      failClosed: "Always",
      flyway: "core V1~V4",
      mixins: "6 Java Mixins",
      depends: "None (Root Platform + 10 JiJ runtime JARs)",
      commands: "/menu, /settings, /help, /claim, /balance, /ops, /suitdev",
      summaryKo:
        "7대 Core API, 순수 JDBC SuitTransaction & R/W 벌크헤드, Zanzibar ReBAC(O(1) 인덱스), MC 26.3 네이티브 Dialog 라이브러리(ADR-030), 3계층 명령어, 바닐라 커맨드 메모리 언로드, JSONL 채팅 감사 로거를 소유합니다.",
      summaryEn:
        "Owns the 7 Core APIs, pure-JDBC SuitTransaction with R/W bulkhead pools, Zanzibar ReBAC (O(1) snapshot index), MC 26.3 native Dialog library (ADR-030), 3-tier commands, vanilla command unload, and non-blocking JSONL chat audit.",
    },
    {
      id: ":suit-social",
      tier: "Service",
      failClosed: "Always",
      flyway: "social V1~V5",
      mixins: "0 Mixins",
      depends: ":suit-core",
      commands: "/guild, /gc, /party, /pc, /friend",
      summaryKo:
        "4계층 소셜 그래프(친구·차단·파티·길드 8비트 RBAC·외교·용병), 탈퇴/추방 이력(guild_membership_history), 무잠금 O(1) IFF 판별기 및 길드/파티 채팅 라우터를 제공합니다.",
      summaryEn:
        "Provides the 4-tier social graph (friends/block, party, guild 8-bit RBAC, diplomacy, mercenaries), membership history tracking, lock-free O(1) IFF resolution, and guild/party chat routing.",
    },
    {
      id: ":suit-zone",
      tier: "Service",
      failClosed: "Always",
      flyway: "zone V1~V2",
      mixins: "33 Mixins (20 Java + 13 Kotlin)",
      depends: ":suit-core, :suit-social",
      commands: "/zone, /ops zone",
      summaryKo:
        "계층형 3D 구역(오목 다각형 삼각화 포함), 5상태 플라즈마 방어막 머신, 48h 지연 타이머, WITHDRAW_ONLY 임대 유예, MC 26.3 엔티티/컨테이너 경계 방어 33종 Mixin을 담당합니다.",
      summaryEn:
        "Handles hierarchical 3D zones (including concave polygon triangulation), 5-state plasma shield machines, 48h timers, WITHDRAW_ONLY lease grace, and 33 boundary enforcement Mixins for MC 26.3.",
    },
    {
      id: ":suit-combat",
      tier: "Service",
      failClosed: "Always",
      flyway: "combat V1~V2",
      mixins: "2 Mixins",
      depends: ":suit-core, :suit-social, :suit-zone",
      commands: "/ops combat, /suitdev combat",
      summaryKo:
        "EULA 준수 20 TPS 가상 탄도 엔진, 3상태 경사장갑(RICOCHET/BLUNT/PENETRATE), 4방향 ERA, HE/APHE 신관, 서브틱 RPM, 150ms 핑 보정 버퍼를 제공합니다.",
      summaryEn:
        "Implements the EULA-compliant 20 TPS virtual ballistic engine, 3-state sloped armor (RICOCHET/BLUNT/PENETRATE), 4-axis ERA, HE/APHE fuzes, sub-tick RPM, and 150ms lag compensation.",
    },
    {
      id: ":suit-economy",
      tier: "Service",
      failClosed: "Optional",
      flyway: "economy V1~V6",
      mixins: "0 Mixins",
      depends: ":suit-core",
      commands: "/bazaar (/bz), /ah (/auction), /ops bazaar",
      summaryKo:
        "PostgreSQL 행 잠금 기반 지정가/즉시 바자 거래소, 14일 TTL 만료, 3단계 정산함(AVAILABLE→DELIVERING→DELIVERED), 비대체 경매장(BIN+AUCTION), 국고 스윕 및 ColdStartMarketMaker를 운영합니다.",
      summaryEn:
        "Runs the PostgreSQL row-locked Bazaar orderbook, 14-day TTL expiry, 3-stage settlement inbox, non-fungible Auction House (BIN + Auction), treasury sweep, and ColdStartMarketMaker.",
    },
    {
      id: ":suit-storage",
      tier: "Service",
      failClosed: "Optional",
      flyway: "storage V1~V3",
      mixins: "1 Java Mixin",
      depends: ":suit-core",
      commands: "/cargo, /ops storage",
      summaryKo:
        "2계층 PostgreSQL Cargo 창고(3단계 인출·모선 제재 감사)와 64 KiB/깊이 1 중첩 가드가 적용된 설치형 27칸 NBT Storage(suit:nbt_storage)를 제공합니다.",
      summaryEn:
        "Delivers 2-tier PostgreSQL Cargo storage with 3-stage withdrawal claims and placeable 27-slot NBT Storage blocks guarded by depth-1 nesting and 64 KiB payload caps.",
    },
    {
      id: ":suit-vessel-core",
      tier: "Service",
      failClosed: "Optional",
      flyway: "vessel V1~V2",
      mixins: "0 Mixins",
      depends: ":suit-core, :suit-social, :suit-zone",
      commands: "/ship",
      summaryKo:
        "공통 함선 코어, 워프 연료 및 잔류 파동(warp waves), 좌표/차원 검증, 가상 안전구역 연동 브릿지를 제공합니다.",
      summaryEn:
        "Provides the shared vessel core, warp fuel accounting, residual warp wave tracking, dimension/coordinate validation, and virtual safezone bridging.",
    },
    {
      id: ":suit-mothership",
      tier: "Service",
      failClosed: "Optional",
      flyway: "mothership V1~V7",
      mixins: "0 Mixins",
      depends: ":suit-core, :suit-vessel-core",
      commands: "/hub (/warp, council, showroom, supply), /ops showroom",
      summaryKo:
        "모선 안전구역, 1인 1표 의회 입법/집행 및 3-모드 거버넌스(OPERATOR/SUPERVISED/COUNCIL), 공공 국고, 조선소, 0-Mixin 슈트 전시장, Day-1 보급 상점을 담당합니다.",
      summaryEn:
        "Manages the Mothership safezone, 1-player-1-vote Council legislation with 3-mode governance, public treasury, shipyard orders, zero-Mixin suit showroom, and Day-1 starter supply.",
    },
    {
      id: ":suit-research",
      tier: "Service",
      failClosed: "Always",
      flyway: "research V1",
      mixins: "0 Mixins",
      depends: ":suit-core, :suit-mothership",
      commands: "/hub research",
      summaryKo:
        "모선 글로벌 연구 트리, 이중 Pacing Cap, 영구 코스메틱 보상, 무잠금 스냅샷 기반 ResearchGate를 제공합니다.",
      summaryEn:
        "Implements the global Mothership research tree, dual pacing caps, permanent cosmetic unlocks, and lock-free ResearchGate snapshots.",
    },
    {
      id: ":suit-news-quest",
      tier: "Service",
      failClosed: "Optional",
      flyway: "news_quest V1~V7",
      mixins: "0 Mixins",
      depends: ":suit-core",
      commands: "/quest (/q)",
      summaryKo:
        "100% 선에스크로 계약 퀘스트, 온보딩 NPC 3종, 3대 캠페인, 멱등 납품 툼스톤 및 3단계 반환함(UnifiedClaimPort)을 운영합니다.",
      summaryEn:
        "Operates 100% pre-escrowed contract quests, 3 onboarding NPCs, 3 campaign types, idempotent delivery tombstones, and 3-stage refund claims.",
    },
    {
      id: ":suit-ops",
      tier: "Service",
      failClosed: "Always",
      flyway: "ops V1~V2",
      mixins: "2 Java Mixins",
      depends: ":suit-core",
      commands: "/ops (sanction, circuit, audit, stale, event, vanilla)",
      summaryKo:
        "SYSTEM/CIVIC 2트랙 제재, 7대 서킷 브레이커(20t reconcile), 5분 경제 이상치 경보, 7도메인 Stale 수동 복구, 3계층 이벤트 스케줄러, 루프백 Prometheus를 통합합니다.",
      summaryEn:
        "Unifies 2-track sanctions, 7 circuit breakers (20t reconcile), 5-minute economy anomaly alerting, 7-domain stale delivery recovery, event scheduling, and loopback Prometheus metrics.",
    },
    {
      id: ":suit-discord",
      tier: "Service",
      failClosed: "Optional",
      flyway: "discord V1~V3",
      mixins: "0 Mixins",
      depends: ":suit-core",
      commands: "/discord",
      summaryKo:
        "외부 SDK 무의존 Java 25 HttpClient, PostgreSQL SKIP LOCKED Outbox(리스 펜싱), 5분 1:1 OTP 계정 연동, Zookie 이중 검증 운영 알림을 제공합니다.",
      summaryEn:
        "Uses dependency-free Java 25 HttpClient with a PostgreSQL SKIP LOCKED Outbox, lease fencing, 5-minute 1:1 OTP linking, and Zookie-verified staff alerts.",
    },
    {
      id: ":suit-exosuit",
      tier: "Feature",
      failClosed: "Optional",
      flyway: "exosuit V1~V6",
      mixins: "5 Mixins (3 Java + 2 Kotlin)",
      depends: ":suit-core, :suit-social, :suit-zone, :suit-combat",
      commands: "/suit, /ops suit",
      summaryKo:
        "단일 Polymer 캐리어 외골격 슈트, 빈티지 불변 스펙, 영구 1-place 무기고 워크벤치, 3화면 GUI(SLB1: 블루프린트), 나노입자/도킹/전투 핫바, 물리 암호키를 구현합니다.",
      summaryEn:
        "Implements single-carrier Polymer exosuits, vintage immutable specs, persistent 1-place Armory workbenches, 3-screen GUIs with SLB1 blueprints, nanoparticle/docking systems, and physical cipher keys.",
    },
    {
      id: ":suit-guild-ships",
      tier: "Feature",
      failClosed: "Always",
      flyway: "guild_ships V1~V4",
      mixins: "0 Mixins",
      depends: ":suit-core, :suit-social, :suit-zone, :suit-vessel-core",
      commands: "/ship duel",
      summaryKo:
        "길드 함선 등록, 상호 동의 결투 계약(정식 duel_id 잠금), ZoneDuelVerifier 실구현체, 길드 해산/구역 삭제 가드를 담당합니다.",
      summaryEn:
        "Handles guild ship registration, mutual duel contracts with canonical duel_id locking, ZoneDuelVerifier implementation, and disband/zone-delete guards.",
    },
    {
      id: ":suit-planets",
      tier: "Feature",
      failClosed: "Conditional",
      flyway: "planets V1~V4",
      mixins: "0 Mixins",
      depends: ":suit-core, :suit-mothership, :suit-research",
      commands: "/planet, /security, /cataclysm",
      summaryKo:
        "동적 행성 보안 등급, 개인 보안 등급(-20~+5) & 4대 속죄 트랙, 길드 연좌, 영구 궤도 집행 영장, 운영자 선언형 대격변을 제공합니다(CBT 격리 플래그 지원).",
      summaryEn:
        "Provides planetary security ratings, personal standing (-20 to +5) with 4 redemption tracks, guild liability, persistent orbital warrants, and operator-declared cataclysms (feature-gated for CBT).",
    },
  ],

  posts: [
    {
      slug: "modular-15-jar-architecture",
      date: "2026-12-28",
      readMin: 7,
      tags: ["Architecture", "PostgreSQL", "Minecraft 26.3"],
      titleKo: "15개의 독립 Fabric JAR과 PostgreSQL SSOT로 우주 SF 마인크래프트 플랫폼 설계하기",
      titleEn: "Designing a 15-JAR Modular Sci-Fi Minecraft Platform on PostgreSQL SSOT",
      excerptKo:
        "단일 거대 모놀리스 플러그인의 결합도·복구 리스크를 깨고, 3계층 DAG·독립 Flyway 15도메인·순수 JDBC R/W 벌크헤드로 544개 테스트를 통과한 아키텍처 여정을 정리합니다.",
      excerptEn:
        "How we broke out of a monolithic mod into 15 zero-split-package Fabric JARs, 15 independent Flyway domains (58 reversible migrations), and a pure-JDBC PostgreSQL SSOT.",
    },
    {
      slug: "mixin-governance-and-headless-gametest",
      date: "2026-12-24",
      readMin: 6,
      tags: ["Minecraft 26.3", "Verification", "Architecture"],
      titleKo: "리플렉션 0건·@Redirect 0건: 49종 Mixin과 32개 Headless GameTest로 지키는 서버 무결성",
      titleEn: "Zero Reflection, Zero @Redirect: Governing 49 Mixins with 32 Headless GameTests",
      excerptKo:
        "Minecraft 26.3 언오브퍼스케이트 환경에서 Mixin 규약 자동 검증, javap SHA-256 바닐라 타깃 베이스라인, 7초 만에 완료되는 실월드 Headless GameTest 파이프라인을 소개합니다.",
      excerptEn:
        "Enforcing zero-reflection, zero-@Redirect Mixin hygiene with javap SHA-256 vanilla target baselines and a 7-second Headless Server GameTest suite on Minecraft 26.3.",
    },
    {
      slug: "suit-architect-voice-mcp-builder",
      date: "2026-12-29",
      readMin: 6,
      tags: ["AI & MCP", "Minecraft 26.3", "Architecture"],
      titleKo: "Suit Architect: 실시간 보이스/비전 AI와 로컬 MCP로 구현한 3D 건축 워크스페이스",
      titleEn: "Suit Architect: Real-Time Voice/Vision AI & Local MCP 3D Building Workspace",
      excerptKo:
        "Gemini Live Barge-in 음성·1 FPS 뷰포트 스트리밍, 127.0.0.1 베어러 토큰 MCP 브리지, 바닐라 무영향 MSPT 적응형 서버 브리지를 비 Jar-in-Jar 구조로 설계한 이야기입니다.",
      excerptEn:
        "Building an Axiom-inspired 3D workspace combining Gemini Live barge-in voice/vision, a loopback bearer-token MCP bridge, and an MSPT-throttled server bridge with zero Jar-in-Jar coupling.",
    },
  ],
};
