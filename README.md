# Cannon Rush (CrazyGames 빌드)

모바일·웹에서 바로 즐기는 2.5D 원근 크라우드 배틀 미니게임입니다. CrazyGames 포털 출시용 빌드이며, 게임 내 텍스트는 영어입니다.

- **테스트 플레이 (GitHub Pages)**: https://yuman9886.github.io/cannon-rush-crazygames/
- **기술 스택**: Phaser 4 · Vite 8 · TypeScript

## 게임 구성
- **일반 테마 5종** (스테이지 번호에 따라 순환): Frostbite Canyon(설원 협곡) · Golden Battery(황금 요새) · Abyssal Bridge(심연 다리) · Volcanic Barrage(화산) · Imperial Siege(공성 성채)
- **특수 모드**: Abyssal Throne(레이드) · Royal Hero Arena(영웅 아레나) · Ancient Stone Fortress(골렘)
- **대포 3종**: Royal / Frost / Siege Cannon
- **전술 스킬**: 독구름 · 동결 · 저격 · 메테오 (각각 상위 단계 존재)
- 표준 / 하드코어 모드, 전술 카드와 시너지, 영구 업그레이드, 업적, 도감(Codex), 일일 출석, 상점

## 맵 렌더링 구조 (일반 테마 ti 0~4)
1. **통맵 그림** `public/assets/maps/map-{0..4}.webp` (504×912)
   - 원본은 1530×2720 그림이고, 화면 420×760에 맞춰 잘라서 씁니다.
   - 도로 위 레인 칸막이는 그림에 넣지 않습니다.
2. **도로 경계 처리** (`renderMap.ts`의 `EDGE_STYLE`)
   - 실제 충돌 경계(`wallBounds`) 바깥을 테마 색으로 살짝 어둡게 하고, 안쪽 가장자리에 얇은 밝은 테두리를 그립니다.
   - 설원(ti 0)은 그림이 경계를 따라가므로 경계 처리를 그리지 않습니다.
3. **레인 칸막이 소품** `public/assets/props/wall-{snow,citadel,abyss,volcano,castle}.webp`
   - `BattleScene.ts`의 `rebuildFgProps`가 충돌 칸막이 위치에 세웁니다.
   - 병사와 같은 층에서 Y 좌표 순으로 겹칩니다.
4. 게이트, 로프, 포탑 등 베이 기물, 성, 대포, 안개는 게임 코드가 따로 그립니다. 맵 그림에는 넣지 않습니다.

특수 모드(ti 5~7)는 절차적 배경(`bg-*`, `tile-*`)을 사용합니다.

## 모듈 구조 (`src/`)
- `main.ts`: 홈·메뉴·HUD 등 DOM UI, 세이브 연동, 게임 부팅
- `game/BattleScene.ts`: Phaser 씬, 전투 시뮬레이션, 배경 베이크, 전경 소품 레이어
- `game/stages.ts`: 스테이지/테마 스펙, 밸런스, 세이브/로드, 충돌 경계(`wallBounds`), 원근 투영(`projectPoint`)
- `game/types.ts`: 유닛·이펙트 타입과 레이아웃 상수
- `game/renderMap.ts`: 맵 배경, 게이트, 로프, 기물, 병사 텍스처, 안개
- `game/renderActors.ts`: 보스·정예·대포 등 동적 액터와 이펙트
- `game/assets.ts`: 이미지 에셋 매니페스트(`SPRITE_MANIFEST`)와 로더
- `game/SpatialGrid.ts`: 근접 전투·타겟 탐색용 공간 그리드
- `game/cards.ts`: 전술 카드와 시너지
- `game/codex.ts`, `daily.ts`, `shop.ts`, `powerGem.ts`, `leaderboard.ts`: 도감, 출석, 상점, 파워젬, 로컬 최고 기록
- `game/crazySdk.ts`, `game/ads.ts`: CrazyGames SDK v3 래퍼와 광고 브리지 (SDK가 없어도 동작)
- `game/audio.ts`: Web Audio 효과음
- `game/versionCheck.ts`, `game/devMode.ts`: 포털 iframe용 버전 처리, 개발용 샌드박스

## 로컬 실행 / 빌드
```bash
npm install
npm run dev      # 개발 서버
npm run build    # tsc + vite build → dist/
npm run preview  # 빌드 결과 미리보기
```
- `vite.config.ts`는 `base: './'`(상대 경로)로 설정돼 있어, `dist/`를 CrazyGames에 그대로 올릴 수 있습니다.

## GitHub Pages 배포
- `.github/workflows/deploy.yml`이 빌드해서 Pages로 배포합니다.
- 현재는 푸시만으로 워크플로가 실행되지 않습니다. 푸시 후 수동으로 실행해야 합니다.
  ```bash
  gh api -X POST repos/yuman9886/cannon-rush-crazygames/actions/workflows/deploy.yml/dispatches -f ref=main
  ```
  또는 GitHub의 Actions 탭 → "Deploy to GitHub Pages" → Run workflow

## 에셋 변환 규칙
- **맵**: Lanczos cover-fit 504×912, 불투명 WebP, quality 86
- **소품**: alpha < 24 제거 → 여백 트림 → Lanczos 리사이즈 → 투명 WebP (quality 86, alpha_quality 90, method 6)
- 언샤프 마스크, 팔레트 양자화는 쓰지 않습니다.
- 원본 PNG와 변환 스크립트는 커밋하지 않습니다.
