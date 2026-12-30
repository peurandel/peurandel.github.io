/* Suit Project Ecosystem Data — Written for humans (plain KO / EN) */
window.SUIT_DATA = {
  repos: [
    {
      name: "suit",
      visibility: "Private",
      roleKo: "메인 우주 SF 마인크래프트 서버 (15개 모듈)",
      roleEn: "Main Space Sci-Fi Minecraft Server (15 Modules)",
      descKo:
        "따로 모드를 깔지 않아도 일반 마인크래프트로 접속할 수 있는 서버입니다. 거래소·외골격 슈트·플라즈마 방어막·탄도 전투·모선 의회를 15개 조각으로 나눠 관리하고, 모든 돈과 아이템을 안전한 DB에 저장합니다.",
      descEn:
        "Join with vanilla Minecraft—no client mods required. Trading, exosuits, plasma shields, ballistic combat, and mothership voting are split into 15 clean modules backed by a safe PostgreSQL database.",
      tags: ["MC 26.3", "15개 모듈", "58+58 DB 복구", "544 테스트"],
      docAnchor: "docs/index.html#suit-platform",
    },
    {
      name: "suit-architect",
      visibility: "Private",
      roleKo: "말과 화면으로 미리 보며 짓는 AI 3D 건축 도구",
      roleEn: "Voice & Vision AI 3D Building Tool",
      descKo:
        "거대한 우주 기지를 블록 하나씩 쌓지 않도록 돕는 건축 도구입니다. 반투명 3D 미리보기를 띄우고 AI 음성이나 브러시로 다듬은 뒤, 마음에 들 때만 한 번에 배치합니다.",
      descEn:
        "Build huge orbital hangars faster with a translucent 3D ghost preview. Edit by voice, vision, or manual brush/gizmo tools, and only commit blocks when you press K.",
      tags: ["원본 무수정", "AI 음성", "3D 미리보기", "30단계 취소"],
      docAnchor: "docs/index.html#tooling-architect",
    },
    {
      name: "suit-debugger",
      visibility: "Private",
      roleKo: "연타·지연 버그를 미리 찾는 클라이언트 검사기",
      roleEn: "Client-Only Bug & Race Condition Tester",
      descKo:
        "서버 파일은 전혀 건드리지 않고, 내 클라이언트만으로 24가지 예외 상황(연타, 렉, 동시 클릭)을 재현해 버그가 없는지 자동 리포트를 뽑아 줍니다.",
      descEn:
        "Tests an unmodified Suit server purely from the client. Defaults to safe DISARMED mode, simulates lag or burst clicks across 24 scenarios, and supports 2-player simultaneous stress tests.",
      tags: ["클라이언트 전용", "24종 검사", "2인 동시 테스트", "F9 정지"],
      docAnchor: "docs/index.html#tooling-debugger",
    },
    {
      name: "ops-agents",
      visibility: "Private",
      roleKo: "직접 처벌하지 않고 보고만 하는 운영 조수",
      roleEn: "Read-Only Ops Assistant & Chat Audit",
      descKo:
        "AI가 실수로 유저를 처벌하지 않도록 읽기 전용으로만 동작합니다. 전화번호·이메일 같은 개인정보를 먼저 가린 뒤 채팅과 서버 상태를 점검해 디스코드로 알려 줍니다.",
      descEn:
        "Strictly read-only so AI never auto-bans anyone. Masks personal info before inspection, summarizes daily server health, and lets human admins label every alert.",
      tags: ["읽기 전용", "개인정보 가림", "일일 브리핑", "디스코드"],
      docAnchor: "docs/index.html#tooling-ops",
    },
    {
      name: "suit-hq",
      visibility: "Private",
      roleKo: "운영 철학·법률·호스팅·런칭 기획 본부",
      roleEn: "Governance, Hosting & Launch Planning HQ",
      descKo:
        "코드가 아닌 '사람이 읽고 결정하는 문서'를 모은 공간입니다. 서버 운영 약속, 디스코드 채널 설계, 서버 비용 비교, 오픈 일정과 아이디어를 관리합니다.",
      descEn:
        "A dedicated home for non-code decisions: server principles, two-tier laws, Discord community design, hosting cost benchmarks, and the phased launch roadmap.",
      tags: ["운영 철학", "서버 사양", "런칭 계획", "문서 본부"],
      docAnchor: "docs/index.html#ecosystem",
    },
    {
      name: "agy-dev-kit",
      visibility: "Private",
      roleKo: "여러 환경에서 똑같이 쓰는 AI 개발 작업 키트",
      roleEn: "Shared AI Agent Skills & Helper Kit",
      descKo:
        "작은 수정은 가볍게, 큰 작업은 꼼꼼하게 처리하도록 돕는 18개 스킬과 토큰 절약용 보조 도구 9개를 모아 여러 계정·컴퓨터에서 공유합니다.",
      descEn:
        "Shares 18 focused skills and 9 lightweight helper commands across cloud and local machines—keeping small edits simple, big changes thorough, and logs compact.",
      tags: ["18개 스킬", "9개 도구", "자동 복구", "MIT"],
      docAnchor: "docs/index.html#tooling-kit",
    },
  ],

  modules: [
    {
      id: ":suit-core",
      tier: "Core",
      failClosed: "Always",
      flyway: "DB 기록 4단계",
      mixins: "연결 코드 6개",
      depends: "없음 (가장 아래 핵심 토대)",
      commands: "/menu, /settings, /help, /claim, /balance, /ops, /suitdev",
      summaryKo:
        "서버 전체의 공통 바닥입니다. 데이터베이스 연결, 정밀한 권한 관리, 3층 명령어, 마인크래프트 기본 다이얼로그 창, 채팅 기록, 천장이 열린 네더(화산 행성) 설정이 들어 있습니다.",
      summaryEn:
        "The shared foundation for the entire server: safe database connections, fine-grained permissions, 3-tier commands, native MC 26.3 dialog menus, chat audit logs, and open-ceiling Nether settings.",
    },
    {
      id: ":suit-social",
      tier: "Service",
      failClosed: "Always",
      flyway: "DB 기록 5단계",
      mixins: "없음",
      depends: ":suit-core",
      commands: "/guild, /gc, /party, /pc, /friend",
      summaryKo:
        "친구·차단, 파티, 길드 등급과 외교·용병 관계를 관리합니다. 전투 중 누가 아군이고 적군인지 바로 구분하고 길드·파티 전용 채팅을 이어 줍니다.",
      summaryEn:
        "Handles friends, blocking, parties, guild ranks, diplomacy, and mercenary contracts—plus fast friend-or-foe checks and guild/party chat channels.",
    },
    {
      id: ":suit-zone",
      tier: "Service",
      failClosed: "Always",
      flyway: "DB 기록 2단계",
      mixins: "연결 코드 33개",
      depends: ":suit-core, :suit-social",
      commands: "/zone, /ops zone",
      summaryKo:
        "개인이나 길드 기지에 3D 보호구역과 플라즈마 방어막을 세웁니다. 폭발·화살·호퍼·신규 몹으로 인한 무단 약탈을 막고, 임대가 끝나면 물건을 꺼낼 유예 기간을 줍니다.",
      summaryEn:
        "Protects personal and guild bases with 3D zones and plasma shields. Blocks griefing via explosions, arrows, hoppers, and mobs, and gives players a grace window to withdraw items after leases end.",
    },
    {
      id: ":suit-combat",
      tier: "Service",
      failClosed: "Always",
      flyway: "DB 기록 2단계",
      mixins: "연결 코드 2개",
      depends: ":suit-core, :suit-social, :suit-zone",
      commands: "/ops combat, /suitdev combat",
      summaryKo:
        "장갑 각도에 따라 총알이 튕기거나 관통하는 우주 SF 전투 엔진입니다. 핑 차이를 보정해 서버에서 공정하고 부드럽게 판정합니다.",
      summaryEn:
        "A server-side sci-fi ballistic combat engine with ricochet/penetration angles, reactive armor, reload stages, and lag compensation for fair hits.",
    },
    {
      id: ":suit-economy",
      tier: "Service",
      failClosed: "Optional",
      flyway: "DB 기록 6단계",
      mixins: "없음",
      depends: ":suit-core",
      commands: "/bazaar (/bz), /ah (/auction), /ops bazaar",
      summaryKo:
        "원하는 가격에 주문을 걸어 사고파는 바자 거래소(14일 자동 만료)와, 하나뿐인 커스텀 슈트·장비를 거래하는 경매장입니다. 동시 클릭 복사 버그를 원천 차단합니다.",
      summaryEn:
        "Runs the orderbook Bazaar (with 14-day expiry) and a non-fungible Auction House for unique suits and gear—protected by strict row locks and 3-step delivery.",
    },
    {
      id: ":suit-storage",
      tier: "Service",
      failClosed: "Optional",
      flyway: "DB 기록 3단계",
      mixins: "연결 코드 1개",
      depends: ":suit-core",
      commands: "/cargo, /ops storage",
      summaryKo:
        "안전한 데이터베이스 창고(Cargo)와 월드에 직접 설치하는 27칸 보관함 블록을 제공합니다. 보관함 안에 보관함을 무한히 넣는 악용도 막습니다.",
      summaryEn:
        "Offers safe database-backed Cargo storage alongside placeable 27-slot storage blocks guarded against nested shulker/bundle exploits.",
    },
    {
      id: ":suit-vessel-core",
      tier: "Service",
      failClosed: "Optional",
      flyway: "DB 기록 2단계",
      mixins: "없음",
      depends: ":suit-core, :suit-social, :suit-zone",
      commands: "/ship",
      summaryKo:
        "함선 등록, 워프 연료 계산, 워프 뒤 남는 파동, 안전한 좌표 이동을 맡는 함선 공통 기반입니다.",
      summaryEn:
        "Provides the core foundation for ships: registration, warp fuel tracking, residual warp waves, and safe dimension/coordinate travel.",
    },
    {
      id: ":suit-mothership",
      tier: "Service",
      failClosed: "Optional",
      flyway: "DB 기록 7단계",
      mixins: "없음",
      depends: ":suit-core, :suit-vessel-core",
      commands: "/hub (/warp, council, showroom, supply), /ops showroom",
      summaryKo:
        "모두가 모이는 우주 모선 허브입니다. 플레이어 1인 1표 의회 투표, 공공 국고, 조선소, 슈트 전시장, 초보자 보급 상점이 모여 있습니다.",
      summaryEn:
        "The central Mothership hub featuring 1-player-1-vote council governance, a public treasury, shipyard orders, a suit showroom, and starter supplies.",
    },
    {
      id: ":suit-research",
      tier: "Service",
      failClosed: "Always",
      flyway: "DB 기록 1단계",
      mixins: "없음",
      depends: ":suit-core, :suit-mothership",
      commands: "/hub research",
      summaryKo:
        "서버 전체 플레이어가 함께 자원을 모아 단계별로 해금하는 글로벌 연구 트리와 영구 치장 보상을 관리합니다.",
      summaryEn:
        "Tracks server-wide cooperative research unlocks, pacing limits, and permanent cosmetic rewards.",
    },
    {
      id: ":suit-news-quest",
      tier: "Service",
      failClosed: "Optional",
      flyway: "DB 기록 7단계",
      mixins: "없음",
      depends: ":suit-core",
      commands: "/quest (/q)",
      summaryKo:
        "보상을 미리 걸어 두어 떼먹힐 걱정 없는 계약 퀘스트, 초보자 안내 NPC 3명, 서버 전체 캠페인을 운영합니다.",
      summaryEn:
        "Runs pre-funded contract quests, three onboarding NPCs, server-wide campaigns, and safe item refund claims.",
    },
    {
      id: ":suit-ops",
      tier: "Service",
      failClosed: "Always",
      flyway: "DB 기록 2단계",
      mixins: "연결 코드 2개",
      depends: ":suit-core",
      commands: "/ops",
      summaryKo:
        "운영자를 위한 종합 제어판입니다. 문제가 생긴 기능만 끄는 비상 차단기 7개, 제재 관리, 멈춘 지급 수동 복구, 경제 이상 알림을 담당합니다.",
      summaryEn:
        "The operator control room: 7 emergency circuit breakers, 2-track sanctions, manual recovery for interrupted deliveries, anomaly alerts, and health metrics.",
    },
    {
      id: ":suit-discord",
      tier: "Service",
      failClosed: "Optional",
      flyway: "DB 기록 3단계",
      mixins: "없음",
      depends: ":suit-core",
      commands: "/discord",
      summaryKo:
        "게임 계정과 디스코드를 5분 일회용 코드로 안전하게 1:1 연결하고, 중요한 서버 알림을 놓치지 않고 보냅니다.",
      summaryEn:
        "Links Minecraft and Discord accounts via 5-minute one-time codes and delivers reliable staff notifications through a persistent database outbox.",
    },
    {
      id: ":suit-exosuit",
      tier: "Feature",
      failClosed: "Optional",
      flyway: "DB 기록 6단계",
      mixins: "연결 코드 5개",
      depends: ":suit-core, :suit-social, :suit-zone, :suit-combat",
      commands: "/suit, /ops suit",
      summaryKo:
        "플레이어가 직접 입는 외골격 슈트입니다. 영구 작업대(무기고)에서 부품과 기능을 조합하고, 설계도로 공유하고, 비행·전투 핫바·암호키를 씁니다.",
      summaryEn:
        "Custom wearable exosuits: build loadouts at persistent Armory workbenches, share blueprints, fly, use quick combat hotbars, and secure drops with cipher keys.",
    },
    {
      id: ":suit-guild-ships",
      tier: "Feature",
      failClosed: "Always",
      flyway: "DB 기록 4단계",
      mixins: "없음",
      depends: ":suit-core, :suit-social, :suit-zone, :suit-vessel-core",
      commands: "/ship duel",
      summaryKo:
        "길드 함선을 등록하고, 두 길드가 서로 동의했을 때만 열리는 함선 결투 계약을 관리합니다.",
      summaryEn:
        "Manages guild ship registration and mutually agreed duel contracts between rival guilds.",
    },
    {
      id: ":suit-planets",
      tier: "Feature",
      failClosed: "Conditional",
      flyway: "DB 기록 4단계",
      mixins: "없음",
      depends: ":suit-core, :suit-mothership, :suit-research",
      commands: "/planet, /security, /cataclysm",
      summaryKo:
        "행성별 치안 등급, 개인 보안 점수(-20 ~ +5)와 속죄 활동, 길드 연좌, 현상수배 영장, 대격변 이벤트를 다룹니다. (초기 테스트 중엔 기본 꺼짐)",
      summaryEn:
        "Adds planetary security ratings, personal standing (-20 to +5) with redemption paths, guild liability, warrants, and operator-declared cataclysms (off by default during CBT).",
    },
  ],

  posts: [
    {
      slug: "modular-15-jar-architecture",
      date: "2026-12-28",
      readMin: 5,
      tags: ["Architecture", "PostgreSQL", "Minecraft 26.3"],
      titleKo: "왜 서버 하나를 15개 조각으로 나눴을까? — 안 무너지는 우주 SF 서버 만들기",
      titleEn: "Why We Split One Minecraft Server Into 15 Pieces",
      excerptKo:
        "거래소 버그를 고치다가 슈트가 고장 나는 일을 막기 위해 15개 독립 모듈로 나누고, 돈과 아이템을 안전한 데이터베이스에 맡긴 이야기를 쉽게 풀어 봤습니다.",
      excerptEn:
        "A plain-language tour of splitting a growing sci-fi Minecraft server into 15 independent pieces—and keeping every coin and item safe in PostgreSQL.",
    },
    {
      slug: "mixin-governance-and-headless-gametest",
      date: "2026-12-24",
      readMin: 4,
      tags: ["Minecraft 26.3", "Verification", "Architecture"],
      titleKo: "마인크래프트 원본은 최소한만 건드리고, 7초 만에 진짜 서버로 검사하는 법",
      titleEn: "Touching Less of Minecraft — and Testing the Real Server in 7 Seconds",
      excerptKo:
        "업데이트할 때마다 서버가 깨지는 주범을 줄이고, 화면 없는 실제 서버를 자동으로 띄워 32가지 핵심 상황을 7초 만에 확인하는 방법을 소개합니다.",
      excerptEn:
        "How we avoid fragile hacks inside Minecraft's internals and run 32 live headless server checks in roughly 7 seconds on every change.",
    },
    {
      slug: "suit-architect-voice-mcp-builder",
      date: "2026-12-29",
      readMin: 4,
      tags: ["AI & MCP", "Minecraft 26.3", "Architecture"],
      titleKo: "Suit Architect: 말로 설명하고 눈으로 미리 보며 우주 기지 짓기",
      titleEn: "Suit Architect: Designing Sci-Fi Bases by Voice and Live Preview",
      excerptKo:
        "거대한 우주 기지를 혼자서도 빠르게 짓기 위해 반투명 3D 미리보기, AI 음성 대화, 서버 보호 장치를 어떻게 묶었는지 쉽게 정리했습니다.",
      excerptEn:
        "How we paired a translucent 3D ghost preview with real-time voice AI and a safe, lag-aware server helper—without touching the core Suit server.",
    },
  ],
};
