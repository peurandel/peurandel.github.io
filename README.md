# `prdSuit` — Suit Project Portal

> **모드 없이 접속하는 우주 SF 마인크래프트 서버 `Suit`의 공식 소개 사이트·개발 일지·쉬운 위키입니다.**
> Live site: **[https://peurandel.github.io](https://peurandel.github.io)**

---

## 주요 구성

- **소개 (`index.html`)**: 6개 저장소 안내, 눌러서 확인하는 15개 서버 모듈 탐색기, **작은 `TODAY` 방문자 카운터**
- **개발 일지 (`posts/`)**: 태그 필터·검색을 지원하는 한/영 개발 기록
- **쉬운 위키 (`docs/`)**: 어려운 용어를 줄이고 쉽게 풀어 쓴 통합 문서
- **방문자 기록 (`stats.html`)**: 오늘 방문자(`TODAY`), 누적 방문자(`TOTAL`), 최근 7일 일별 막대 그래프, 페이지별 조회수

---

## 방문자 카운터 & 상세 분석 설정

1. **기본 방문자 카운터 (별도 가입 필요 없음)**:
   - 모든 페이지 하단의 `TODAY · TOTAL` 칸과 메인 화면의 작은 `TODAY` 배지가 `assets/js/visitor.js`로 자동 동작합니다.
   - 한국 시간(KST) 자정 기준으로 `TODAY`가 새로 시작하며, 같은 탭에서 새로고침(F5)할 때는 중복 집계하지 않습니다.
   - 쿠키·IP·로그인 정보는 수집하지 않습니다.
2. **상세 통계 대시보드 추가 (선택 사항 — 무료 GoatCounter)**:
   - 유입 경로, 국가, 브라우저 등 자세한 방문 기록을 보고 싶다면 [GoatCounter](https://www.goatcounter.com/)에서 무료 코드를 만든 뒤, `assets/js/visitor.js`의 `goatcounterCode: ""` 한 줄에 코드만 적어 주세요.

---

## 새 글 추가하기

```bash
node scripts/new-post.mjs \
  --slug my-new-topic \
  --title-ko "한국어 포스트 제목" \
  --title-en "English Post Title" \
  --tags "Architecture,Minecraft 26.3"
```

생성된 파일 정보를 `assets/js/data.js`의 `SUIT_DATA.posts` 맨 위에 추가하고 `main` 브랜치에 푸시하면 GitHub Actions가 자동으로 사이트를 배포합니다.
