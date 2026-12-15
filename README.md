# Whatjang

강원도 전통시장과 오일장의 장날, 먹거리, 주변 관광 정보를 연결하는 로컬 장터 여행 서비스입니다.

사용자의 위치와 방문 날짜를 기반으로 시장을 탐색하고, 시장 상세 정보부터 먹거리 트렌드, 현장 제보, 주변 관광지와 길찾기까지 하나의 흐름으로 제공합니다.

[🌐 서비스 바로가기](https://whatjang.vercel.app)  
[🎬 시연 영상 바로가기](https://www.youtube.com/watch?v=0FH0gSDhptQ)

---

## 🖥️ Screenshots

### Core Features

<table>
  <tr>
    <th align="left" width="50%">Home</th>
    <th align="left" width="50%">Market Detail</th>
  </tr>
  <tr>
    <td valign="top" align="left">
      <img src="docs/images/home.png" width="280" />
    </td>
    <td valign="top" align="left">
      <img src="docs/images/market-detail.png" width="280" />
    </td>
  </tr>
  <tr>
    <td valign="top">
      <strong>홈 화면</strong><br/>
      오늘의 장터, 먹거리 트렌드, 장날 캘린더
    </td>
    <td valign="top">
      <strong>시장 상세</strong><br/>
      시장 정보, 장날, 편의시설, 먹거리 정보
    </td>
  </tr>
</table>

### Explore & Discover

<table>
  <tr>
    <th align="left" width="50%">Local Recommendations</th>
    <th align="left" width="50%">Food Trends</th>
  </tr>
  <tr>
    <td valign="top" align="left">
      <img src="docs/images/local-recommendations.png" width="280" />
    </td>
    <td valign="top" align="left">
      <img src="docs/images/food-trends.png" width="280" />
    </td>
  </tr>
  <tr>
    <td valign="top">
      <strong>주변 장소 추천</strong><br/>
      주변 음식점 및 관광지 탐색
    </td>
    <td valign="top">
      <strong>먹거리 트렌드</strong><br/>
      검색 증가율 및 트렌드 기반 시장 추천
    </td>
  </tr>
</table>

### Place Information

<table>
  <tr>
    <th align="left">Place Detail</th>
  </tr>
  <tr>
    <td valign="top" align="left">
      <img src="docs/images/place-detail.png" width="280" />
    </td>
  </tr>
  <tr>
    <td valign="top">
      <strong>장소 상세</strong><br/>
      장소 소개, 운영시간, 메뉴 및 길찾기 정보
    </td>
  </tr>
</table>

---

## Features

| Category                 | Features                                                                                       |
| ------------------------ | ---------------------------------------------------------------------------------------------- |
| **Market**               | 전통시장 목록 및 키워드 검색, 현재 위치 기반 가까운 시장 탐색, 거리 정보 제공                  |
| **Market Detail**        | 시장별 장날, 대표 이미지, 대표 상품, 편의시설 및 상세 정보 조회, 현장 제보 목록 연동           |
| **Market Calendar**      | 오늘 열리는 시장 탐색, 월 / 주 단위 장날 캘린더, 날짜별 운영 시장 조회                         |
| **Weekly Curation**      | 주간 먹거리 트렌드, 검색 · 쇼핑 증가율 및 주요 지표, 데이터 출처 및 수집 상태 표시             |
| **Trend Recommendation** | 트렌드 기반 추천 시장 제공, 홈에서 선택한 트렌드와 상세 인사이트 연동                          |
| **Report**               | 시장 이용자 제보 등록 · 조회 · 삭제, 최대 3장 이미지 첨부, 카테고리 및 키워드 기반 피드 필터링 |
| **Report Interaction**   | 댓글 · 대댓글, 도움됨 · 잘못된 정보 반응, 제보 북마크 등록 · 해제                              |
| **My Page**              | 내 제보 및 북마크 제보 조회, 페이지 탐색, 시장 즐겨찾기 연동                                   |
| **Local Tour**           | 시장 주변 음식점 · 관광지 · 카페 조회, 장소 목록과 지도 선택 상태 연동                         |
| **Place Detail**         | 운영시간, 휴무일, 주차, 메뉴, 전화번호 및 홈페이지 정보 제공                                   |
| **Directions**           | 현재 위치 기반 도보 · 자전거 길찾기, Kakao Maps 길찾기 연동                                    |
| **Authentication**       | Kakao OAuth 로그인, 회원 온보딩 상태 기반 접근 제어, Access Token 자동 갱신 및 요청 재처리     |

---

## Engineering Highlights

### 1. Server State & Cache Synchronization

TanStack Query를 기반으로 서버 상태를 관리하고, Zustand는 인증과 회원 정보 등 클라이언트 전역 상태에 사용합니다.

| 항목                  | 구현 내용                                              |
| --------------------- | ------------------------------------------------------ |
| Server State          | TanStack Query 기반 API 데이터 관리                    |
| Client State          | Zustand 기반 인증 및 회원 정보 관리                    |
| Query Key             | 검색 조건, 위치, 날짜, 카테고리별 독립적인 캐시 관리   |
| Cache Policy          | `staleTime` 1분, `refetchOnWindowFocus` 비활성화       |
| Cache Synchronization | 제보, 반응, 북마크, 댓글 변경 후 관련 Query Cache 갱신 |

제보 등록 · 삭제, 사용자 반응, 북마크, 댓글 등의 상태 변경 후 관련 Query Cache를 갱신해 피드 · 상세 · 시장 상세 · 마이페이지 간 상태를 동기화합니다.

### 2. API Client & Authentication

Axios 기반 공통 API Client에서 인증과 오류 처리를 관리합니다.

| 기능           | 구현 내용                                              |
| -------------- | ------------------------------------------------------ |
| Access Token   | 인증 요청에 Access Token 자동 첨부                     |
| Public API     | 인증이 필요하지 않은 요청 분리                         |
| Token Refresh  | `401 Unauthorized` 응답 시 Access Token 갱신           |
| Request Retry  | Refresh 성공 후 기존 요청 자동 재시도                  |
| Error Handling | Refresh 실패 시 인증 상태 초기화 및 API 오류 공통 처리 |
| Concurrency    | 하나의 Refresh Promise를 공유해 중복 토큰 갱신 방지    |

**Token Refresh Flow**

```text
API Requests
     │
     ▼
401 Unauthorized
     │
     ▼
Shared Token Refresh
     │
     ▼
Access Token Update
     │
     ▼
Request Retry
```

### 3. Data Fetching & Request Optimization

| 기능            | 구현 내용                                               |
| --------------- | ------------------------------------------------------- |
| Infinite Scroll | `IntersectionObserver` 기반 시장 목록 및 제보 피드 조회 |
| Pagination      | 마이페이지 내 제보 · 북마크 제보 3개 단위 페이지 탐색   |
| Debounce        | 검색 입력 시 불필요한 API 요청 감소                     |
| Query Caching   | 조회 조건별 데이터 캐싱 및 재사용                       |
| Lazy Request    | 사용자가 길찾기 버튼을 선택한 시점에 경로 API 요청      |

TanStack Query를 활용해 필요한 시점에 데이터를 점진적으로 조회하고, 사용자 행동에 맞춰 불필요한 요청을 줄입니다.

### 4. Shared Kakao Map

시장 상세와 관광 기능에서 사용하는 지도 로직을 공통 `KakaoMap` 컴포넌트로 분리했습니다.

| 기능           | 구현 내용                       |
| -------------- | ------------------------------- |
| SDK Loading    | Kakao Maps SDK 로딩 관리        |
| Marker         | 시장 및 주변 장소 Marker 표시   |
| Custom Overlay | 지도 내 사용자 정의 정보 표시   |
| Selection      | 선택된 Marker 상태 관리         |
| Map Control    | 지도 중심 이동 및 상호작용 관리 |

```text
Market Detail ─┐
               ├── KakaoMap
Local Tour ────┘
```

### 5. Google Analytics 4 (GA4)

Google Analytics 4를 연동해 주요 사용자 행동을 이벤트 기반으로 추적합니다.

| 추적 영역       | 주요 이벤트                                         |
| --------------- | --------------------------------------------------- |
| Page View       | SPA 페이지 이동에 따른 페이지뷰                     |
| Authentication  | `login`, `signup_complete`                          |
| Market          | `market_search`, `market_view`, `market_directions` |
| Market Favorite | `market_favorite_add`, `market_favorite_remove`     |
| Nearby Places   | `nearby_places_view`, `nearby_place_directions`     |
| Report          | `report_view`, `report_create`                      |
| Report Reaction | `report_like`, `report_incorrect`                   |
| Report Comment  | `report_comment_create`                             |
| Report Bookmark | `report_bookmark_add`, `report_bookmark_remove`     |
| Weekly Curation | `trend_view`, `trend_keyword_select`                |

**Analytics Implementation**

- 공통 `trackEvent` 함수로 이벤트 전송 관리
- 사용자 행동 및 API 요청 성공 시점에 맞춰 이벤트 수집
- 중복 이벤트 방지를 위한 컴포넌트별 추적 처리
- 개발 환경에서는 이벤트 전송 제한
- Production 환경에서만 GA4 동작
- `NEXT_PUBLIC_GA_ID` 환경 변수로 측정 ID 관리

GitHub Actions와 Vercel 배포 환경에 GA4 환경 변수를 연동해 배포 환경별 설정을 관리합니다.

### 6. PWA & Runtime Caching

모바일 환경을 고려해 PWA와 Workbox Runtime Cache를 적용했습니다.

| Resource     | Strategy               | Description                      |
| ------------ | ---------------------- | -------------------------------- |
| Font         | Cache First            | 캐시된 폰트 우선 사용            |
| Static Image | Stale While Revalidate | 캐시 표시 후 백그라운드 갱신     |
| GET API      | Network First          | 네트워크 우선, 실패 시 캐시 활용 |
| Document     | Offline Fallback       | 오프라인 대체 화면 제공          |

Web App Manifest와 Service Worker를 통해 Standalone App 및 Offline Fallback을 지원합니다.

---

## Tech Stack

| Category     | Stack                             |
| ------------ | --------------------------------- |
| Framework    | Next.js 16.2.9 · App Router       |
| UI           | React 19.2.4                      |
| Language     | TypeScript 5                      |
| Styling      | Tailwind CSS 4                    |
| Server State | TanStack Query 5                  |
| Client State | Zustand 5                         |
| HTTP Client  | Axios                             |
| Map          | react-kakao-maps-sdk · Kakao Maps |
| PWA          | @ducanh2912/next-pwa · Workbox    |
| Analytics    | Google Analytics 4                |
| CI/CD        | GitHub Actions · Vercel           |

---

## Architecture

```text
                      Next.js App Router
                             │
                    Page / Components
                             │
              ┌──────────────┴──────────────┐
              │                             │
         Query Hooks                     Zustand
              │                       Client State
       ┌──────┴───────┐
       │              │
   Services       Domain API
  (when needed)       ▲
       │              │
       └──────────────┘
              │
         Axios Client
              │
   ┌──────────┼───────────┐
   │          │           │
 Auth     Token Refresh  ApiError
   │          │           │
   └──────────┴───────────┘
              │
         Backend API
```

단순 API 요청은 Query Hook에서 Domain API를 직접 사용하고, 여러 API의 조합이나 데이터 가공이 필요한 경우에만 Service 계층을 사용합니다.

---

## Project Structure

```text
src/
├── app/          # App Router 기반 페이지 및 페이지 전용 UI / Hook
├── components/   # 여러 화면에서 재사용하는 공통 UI
├── constants/    # 공통 상수 및 UI 설정
├── hooks/        # 공통 Hook 및 Query 로직
├── lib/
│   ├── api/      # API Client 및 도메인별 API
│   ├── browser/  # Geolocation 등 Browser API
│   └── kakao/    # Kakao 연동
├── mocks/        # 개발용 Mock / 정적 데이터
├── providers/    # Global Provider
├── services/     # API 조합 및 도메인 데이터 가공 로직
├── stores/       # Zustand 기반 Client State
├── styles/       # Theme / Animation
├── types/        # API / Domain Type
└── utils/        # 공통 Utility
```

페이지 전용 컴포넌트와 Hook은 해당 Route 내부에 배치하고, 여러 화면에서 실제로 재사용되는 로직만 공통 영역으로 분리합니다.

---

## CI/CD

GitHub Actions와 Vercel CLI를 기반으로 코드 검증과 Preview / Production 배포를 자동화했습니다.

### CI Pipeline

```text
Pull Request
develop / main
     │
     ▼
     CI
     │
     ├── npm ci
     ├── TypeScript Check
     ├── ESLint
     ├── Prettier Check
     └── Next.js Build
```

### Deployment

| Trigger           | Deployment        |
| ----------------- | ----------------- |
| Push to `develop` | Vercel Preview    |
| Push to `main`    | Vercel Production |

`npm run check`에서 TypeScript, ESLint, Prettier 검증을 수행하고 CI에서 Next.js Build까지 완료되어야 코드 검증이 완료됩니다.

---

<details>
<summary><strong>Getting Started</strong></summary>

### Requirements

| 항목            | 버전 |
| --------------- | ---- |
| Node.js         | 22   |
| Package Manager | npm  |

### Installation

```bash
git clone https://github.com/whatjang/frontend.git

cd frontend

nvm use
npm install
npm run dev
```

개발 서버: `http://localhost:3000`

### Environment Variables

```bash
cp .env.example .env.local
```

| Environment Variable             | Description                       |
| -------------------------------- | --------------------------------- |
| `NEXT_PUBLIC_KAKAO_REST_API_KEY` | Kakao REST API Key                |
| `NEXT_PUBLIC_KAKAO_MAP_KEY`      | Kakao Maps JavaScript Key         |
| `NEXT_PUBLIC_API_BASE_URL`       | Backend API Base URL              |
| `NEXT_PUBLIC_GA_ID`              | Google Analytics 4 Measurement ID |

### Validation

```bash
npm run check
npm run build:only
```

</details>

---

<details>
<summary><strong>Development Convention</strong></summary>

### Branch

```text
{type}/{name}-{description}#{issue}
```

| Branch Type | Description    |
| ----------- | -------------- |
| `feature`   | 신규 기능 개발 |
| `fix`       | 버그 수정      |
| `refactor`  | 코드 구조 개선 |

예시:

```text
feature/sheepyis-weekly-curation#106
fix/sheepyis-tour-detail-multi-info-ui#157
refactor/sheepyis-market-card-link#155
```

### Commit

```text
{emoji} {Type}: {description}
```

| Type     | Example                               |
| -------- | ------------------------------------- |
| Feat     | ✨ Feat: 주간 먹거리 트렌드 API 연동  |
| Fix      | 🐛 Fix: 관광지 상세 정보 UI 수정      |
| Refactor | ♻️ Refactor: 시장 조회 로직 개선      |
| Design   | 🎨 Design: 제보 카테고리 태그 UI 통일 |
| Delete   | 🔥 Delete: 미사용 시장 제보 타입 제거 |
| Docs     | 📝 Docs: README 업데이트              |
| Release  | 🚀 Release: 프론트 주요 기능 반영     |

기능 개발은 `develop` 브랜치를 기준으로 진행하고, 작업 완료 후 Pull Request를 통해 반영합니다.

</details>
