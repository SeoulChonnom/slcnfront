# UI/UX 개선사항 정리

2026-11-16에 운영 사이트(`https://slcn.duckdns.org`)를 실제 브라우저로 돌아보며 찾은 UI/UX 개선사항이다.
라우트마다 문서 하나씩이고, 여러 화면에 공통으로 나타나는 문제는 [00-global.md](00-global.md)에 모았다.

## 결론: 왜 정보가 눈에 들어오지 않는가

화면마다 따로 고칠 문제가 아니라, 아래 네 가지 공통 원인이 거의 모든 화면에서 겹쳐 나타난다.

1. **본문과 보조 텍스트의 밝기 차이가 없다(다크 테마).** 본문 `#ffffff`는 대비 17.2:1, 보조 `#d8ced2`는 11.2:1이다. 둘 다 "밝은 흰색"으로 보여서 무엇이 핵심 값이고 무엇이 설명인지 구분되지 않는다. 라이트 테마는 16.4:1 대 5.3:1로 구분이 된다.
2. **글자 크기 단계가 너무 촘촘하다.** 본문 영역에서 12·13·14·15·16px가 모두 쓰인다. 232자뿐인 홈 화면에 글자 크기가 9가지다. 1px 차이는 위계로 읽히지 않는다.
3. **라벨이 값보다 굵고 크다.** 매물 상세는 질문(15px/600)이 답변(16px/400)보다 눈에 띄고, 주간 달력은 시간 축(16px/600)이 가장 강하다. 사용자가 찾는 것은 값인데 라벨이 먼저 보인다.
4. **빈 값과 자리 채움 문구가 실제 정보 자리를 차지한다.** `없음`이 28px 제목으로, `0회`가 목록 행의 가장 큰 숫자로, "한줄평을 아직 쓰지 않았습니다."가 본문으로 표시된다.

이 네 가지는 [00-global.md](00-global.md)의 G-01 ~ G-04, G-14에서 다룬다. 토큰과 공통 컴포넌트에서 고치면 전 화면에 효과가 난다.

## 먼저 고칠 것

| 순서 | 항목 | 문서 | 이유 |
|---|---|---|---|
| 1 | 보조 텍스트 색을 한 단계 낮추고 3단계 텍스트 색 체계 만들기 | [G-01](00-global.md) | 전 화면의 위계가 한 번에 생긴다 |
| 2 | 본문 글자 크기를 16 / 14 / 12 세 단계로 줄이기 | [G-02](00-global.md) | 13px·15px 제거만으로 단계 차이가 보인다 |
| 3 | 모바일 하단 메뉴 뒤로 본문이 그대로 읽히는 문제 | [G-05](00-global.md) | 스크롤 중 본문과 메뉴 글자가 겹친다. 블러가 실제로 적용되지 않고 있다 |
| 4 | 임장 기록 수정의 삭제·저장 버튼 위계 뒤집힘 | [22](22-inspection-visit-edit.md) | 삭제가 가장 눈에 띄는 버튼이다 |
| 5 | 매물 제목이 `없음`으로 표시되는 문제 | [21](21-inspection-property-detail.md), [20](20-inspection-area-detail.md) | 목록과 상세의 1순위 정보가 무의미한 값이다 |
| 6 | 임장 계획하기 모바일 하단 버튼 깨짐 | [19](19-inspection-register.md) | "나가기", "다음"이 세로로 줄바꿈된다 |
| 7 | 데스크톱·모바일 메뉴 순서와 항목 통일 | [G-06](00-global.md) | 기기마다, 화면마다 메뉴가 다르다 |
| 8 | 페이지 폭과 제목 위치 통일 | [G-07](00-global.md) | 화면을 옮길 때마다 제목 위치가 바뀐다 |

## 문서 목록

| 문서 | 라우트 | 확인 상태 |
|---|---|---|
| [00-global.md](00-global.md) | 전 화면 공통 | 확인 |
| [01-home.md](01-home.md) | `/main`, `/mobile` | 확인 (여행 기록 0건 상태) |
| [02-login.md](02-login.md) | `/main/login`, `/mobile/login` | 확인 (입력·오류 상태 제외) |
| [03-travel-list.md](03-travel-list.md) | `/travel` | 빈 상태만 확인 |
| [04-travel-register.md](04-travel-register.md) | `/travel/register` | 초기 상태만 확인 |
| [05-travel-detail.md](05-travel-detail.md) | `/travel/:id` | **미확인** (데이터 없음) |
| [06-travel-edit.md](06-travel-edit.md) | `/travel/:id/edit` | **미확인** (데이터 없음) |
| [07-trip-list.md](07-trip-list.md) | `/map` | 확인 (기록 1건) |
| [08-trip-register.md](08-trip-register.md) | `/map/register` | 1단계만 확인 |
| [09-trip-detail.md](09-trip-detail.md) | `/map/:id` | **미확인** (퀴즈 잠금) |
| [10-calendar-month.md](10-calendar-month.md) | `/calendar` | 확인 (일정 0건 상태) |
| [11-calendar-week.md](11-calendar-week.md) | `/calendar/week` | 확인 (일정 0건 상태) |
| [12-shoes-catalog.md](12-shoes-catalog.md) | `/shoesRecom` | 확인 |
| [13-shoe-detail.md](13-shoe-detail.md) | `/:brand/:shoesName` | 확인 (뉴발란스 574) |
| [14-house.md](14-house.md) | `/house` | 오류·준비 중 상태만 확인 |
| [15-profile.md](15-profile.md) | `/profile` | 확인 |
| [16-profile-verify.md](16-profile-verify.md) | `/profile/verify` | 초기 상태만 확인 |
| [17-profile-edit.md](17-profile-edit.md) | `/profile/edit` | **미확인** (비밀번호 필요) |
| [18-inspection-area-list.md](18-inspection-area-list.md) | `/inspection` | 확인 |
| [19-inspection-register.md](19-inspection-register.md) | `/inspection/register` | 1단계만 확인 |
| [20-inspection-area-detail.md](20-inspection-area-detail.md) | `/inspection/:areaId` | 확인 |
| [21-inspection-property-detail.md](21-inspection-property-detail.md) | `/inspection/:areaId/property/:propertyId` | 확인 |
| [22-inspection-visit-edit.md](22-inspection-visit-edit.md) | `/inspection/:areaId/visit/:visitId/edit` | 확인 (저장 동작 제외) |
| [23-inspection-property-edit.md](23-inspection-property-edit.md) | `.../visit/:visitId/property/:propertyId/edit` | 상단~중단만 확인 |
| [24-inspection-questions.md](24-inspection-questions.md) | `/inspection/questions` | 확인 (수정 동작 제외) |
| [25-not-found.md](25-not-found.md) | `/404` | 확인 |

라우트 표기는 기기 접두사를 뺀 것이다. 실제 주소는 `/main/...`(데스크톱)과 `/mobile/...`(모바일)이다.

## 심각도 기준

| 등급 | 의미 |
|---|---|
| P0 | 화면이 깨졌거나 사용자가 잘못된 행동을 하게 만든다 |
| P1 | 정보가 눈에 들어오지 않는 직접 원인이다 |
| P2 | 화면 사이의 일관성이나 완성도 문제다 |
| P3 | 다듬으면 좋은 수준이다 |

## 확인 방법

- **브라우저**: Mac의 Chrome에 Claude 확장으로 연결했다. 사용자 계정으로 이미 로그인된 상태였다. 로그인 화면만 로그인되지 않은 앱 내장 브라우저에서 봤다.
- **화면 크기**: Chrome 창 크기가 바뀌지 않아, 같은 출처의 iframe을 띄워 데스크톱 1440px 폭과 모바일 390×844로 렌더링했다. 미디어 쿼리는 iframe 폭을 따른다. 로그인 화면은 내장 브라우저의 1440×900, 375×812 에뮬레이션을 썼다.
- **테마**: 시스템 설정을 따라 다크 테마로 표시됐고, 모든 화면을 다크로 봤다. 라이트 테마는 `data-theme` 속성을 임시로 바꿔 6개 라우트의 대비 수치와 6개 화면 캡처(데스크톱 홈·임장 지역 상세, 모바일 홈·임장 목록·달력·신발 추천)만 확인했다. 사용자의 테마 설정은 바꾸지 않았다.
- **측정**: 각 화면에서 스크립트로 보이는 텍스트의 글자 크기·굵기·전경색·배경색을 읽어 글자 수 기준으로 집계했다. 대비는 WCAG 공식으로 계산했다. 누를 수 있는 요소의 크기도 읽어 모바일은 44px, 데스크톱은 24px 미만을 셌다.
- **동작**: 읽기 전용으로만 돌아봤다. 폼 제출, 저장, 삭제, 퀴즈 풀이는 하지 않았다. 운영 데이터는 바뀌지 않았다.

## 확인하지 못한 것

- **데이터가 없어 볼 수 없던 화면**: 여행 상세, 여행 수정. 이 계정에 여행 기록이 0건이다.
- **잠겨 있어 볼 수 없던 화면**: 나들이 상세(퀴즈를 풀어야 열린다), 프로필 수정(비밀번호 확인이 필요하다).
- **여러 단계 폼의 2단계 이후**: 나들이 기록하기의 지도·퀴즈 단계, 임장 계획하기의 기본 정보·확인 매물 단계.
- **대화상자**: 일정 추가, 캘린더 관리, 삭제 확인, 질문 수정 등.
- **상태**: 입력 오류, 저장 중, 불러오는 중, 호버, 포커스, 키보드 탐색, 화면 낭독기 동작.
- **일정이 있는 달력**, **지도가 그려진 방문 순서**(위치가 저장된 매물이 없다), **내집찾기의 정상 데이터 상태**(운영에서 규칙·통계를 불러오지 못했다).
- **실제 휴대폰**: 터치, 안전 영역, 키보드가 올라온 상태.
- **대비 계산의 한계**: 단색 배경만 계산했다. 그라디언트나 이미지 위의 글자는 반영되지 않았다.
- **캡처 이미지**: 화면은 캡처해서 직접 봤지만 저장소에 저장하지 않았다. 임장 메모 같은 개인 기록이 찍혀 있기 때문이다. 문서에도 메모 내용은 옮기지 않았다.
- **수정 제안의 색상 값**: 제안한 색은 계산으로 구한 값이다. 대비 수치는 검산했지만 화면에 적용해 본 것은 아니다. 적용 후 화면과 대비 테스트로 다시 확인해야 한다.

## 정정 기록

- **2026-11-16, 모바일 하단 메뉴**: 처음에는 "페이지 마지막 내용이 메뉴에 가려진다(P0)"고 적었다. 9개 화면을 끝까지 스크롤해 재 보니 마지막 글자와 메뉴 사이에 24 ~ 128px 여유가 있었다. 실제 문제는 스크롤 중 본문이 메뉴 뒤로 그대로 읽히는 것이다(P1). [G-05](00-global.md)와 관련 라우트 문서의 표현과 등급을 고쳤다.
- **2026-11-16, 텍스트 색 제안값**: 처음 제안한 3단계 색 `#8b8387`은 가장 밝은 다크 배경에서 4.03:1로 기준에 못 미친다. `#989094`(4.78:1)로 바꿨다. [G-01](00-global.md) 참고.
- **2026-11-16, 제목 왼쪽 위치 개수**: 9가지가 아니라 10가지다.

## 설계 문서 반영

공통 개선사항은 저장소 루트의 `DESIGN.md`에 규칙으로 반영했다(§3 Text hierarchy, §4 Information hierarchy, §5 The Page Frame Rule, §6 The Glass Legibility Rule, §8.5, §8.9, §8.13, §8.15, §8.16, §10, §13). 이 문서를 쓸 때는 코드를 바꾸지 않았고, 2026-11-16부터 2026-11-17 사이에 열 단계로 구현했다. 구현 결과는 아래 "구현 반영 (2026-11-17)"에, 아직 남은 것은 `DESIGN.md` §17 Known Gaps에 있다.

## 구현 반영 (2026-11-17)

상태는 코드와 테스트를 읽고 정했다. 렌더링한 화면으로 다시 감사한 것은 아니다. 그래서 "반영"은 코드에 구현되어 있다는 뜻이고, 화면에서 확인했다는 뜻이 아니다. 각 라우트 문서의 헤더 표에 `반영 상태` 행을 더했다.

### 먼저 고칠 것

| 순서 | 항목 | 상태 | 근거 |
|---|---|---|---|
| 1 | 3단계 텍스트 색 체계 (G-01) | 반영 | `src/styles/tokens.css`, `src/styles/__tests__/text-tier-contrast.test.ts` |
| 2 | 글자 크기 단계 줄이기 (G-02) | 반영 | `src/styles/tokens.css`, `src/styles/__tests__/type-ramp.test.ts` |
| 3 | 모바일 하단 메뉴 뒤로 본문이 읽히는 문제 (G-05) | 반영 | `src/styles/components-mobile.css`, `src/styles/__tests__/glass-legibility.test.ts` |
| 4 | 임장 기록 수정의 삭제·저장 위계 (VEDIT-01) | 반영 | `src/domains/inspection/components/InspectionVisitEditSection.tsx`, `danger-quiet` 버튼 |
| 5 | 매물 제목 `없음` (PROP-01, AREA-02) | 반영 | `src/domains/inspection/utils/property-title.ts` |
| 6 | 임장 계획하기 모바일 하단 버튼 (IREG-01) | 반영 | `src/components/ui/FormActionBar.tsx`, `src/styles/form-layout.css` |
| 7 | 메뉴 순서와 항목 통일 (G-06) | 반영 | `src/components/layout/navigation-items.ts` |
| 8 | 페이지 폭과 제목 위치 통일 (G-07) | 반영 | `src/app/shells/page-frame.ts`, `src/styles/__tests__/page-frame.test.ts` |

### 공통 항목

| 항목 | 상태 | 근거 |
|---|---|---|
| G-01 텍스트 3단계 | 반영 | `tokens.css`, `text-tier-contrast.test.ts` |
| G-02 글자 크기 | 반영 | `tokens.css`, `type-ramp.test.ts` |
| G-03 굵기 | 일부 반영 | `src/styles/globals.css`(`strong`, `b`, `th`). 모바일 주간 달력의 굵기 비중은 다시 재지 않았다 |
| G-04 라벨과 값 | 일부 반영 | 임장 읽기 화면, `src/domains/home/components/HomeValue.tsx`. 보지 못한 화면은 확인하지 않았다 |
| G-05 하단 메뉴 블러 | 반영 | `components-mobile.css`, `glass-legibility.test.ts`. 운영 Chrome의 계산값은 다시 읽지 않았다 |
| G-06 메뉴 | 반영 | `navigation-items.ts`, `NavigationMoreMenu.tsx`, `src/components/layout/__tests__/` |
| G-07 페이지 프레임 | 반영 | `page-frame.ts`, `page-frame.test.ts` |
| G-08 상단 제목 | 반영 | `src/test/regression/__tests__/page-title-smoke.test.tsx`(7개 화면) |
| G-09 누름 영역 | 일부 반영 | `src/styles/hit-area.css`, `hit-area.test.ts`. 모든 요소를 확인한 것은 아니다 |
| G-10 버튼 위계 | 반영 | `src/components/ui/button-class-name.ts`, `src/components/ui/__tests__/Button.test.tsx` |
| G-11 입력 폼 | 일부 반영 | `form-fields.test.ts`, `src/components/ui/`. 한 줄 입력 두 곳이 남았다 |
| G-12 빈 상태 | 반영 | `src/components/ui/EmptyState.tsx` |
| G-13 다크 로고 | 남음 | 다크용 로고 파일이 없다 |
| G-14 빈 값 | 일부 반영 | `property-title.ts`, `src/domains/inspection/utils/area-summary.ts`. 집계는 백엔드 확인이 남았다 |
| G-15 데스크톱 상단 메뉴 | 반영 | `src/styles/components-pc.css`, `glass-legibility.test.ts` |
| G-16 그 밖의 공통 사항 | 남음 | `src/components/layout/Footer.tsx`의 "© 2024 SLCN."과 `http://` 링크 |

### 남은 것

`DESIGN.md` §17의 "What remains open"과 같은 목록이다.

- 다크 테마용 로고 파일이 없다. 로고는 `src/assets/img/SLCN.webp` 하나다.
- 신발 데이터(`src/domains/shoes/data/shoes-data.ts`)에 `purchaseUrl`이 없어 신발 상세의 구매 버튼이 나오지 않는다.
- 백엔드 확인: `InspectionArea.visitCount`와 `totalPropertyCount`가 완료된 방문만 세는지, `topProperty`가 완료되지 않은 방문을 무시하는지 알 수 없다.
- 임장 기록 수정(`InspectionVisitEditSection.tsx`)은 자동 저장이라 주 버튼이 "저장"이 아니라 완료 전환이다. `DESIGN.md` §8.15의 "버튼 말은 하는 일을 말한다"를 지키지 못한다.
- 나들이 등록의 상단 뒤로 가기는 저장하지 않은 내용 확인 창을 거치지 않는다. 폼의 "취소"는 거친다(`DetailMobileShell.tsx`, `TripRegisterWizard.tsx`).
- 여행 날짜별 편집기의 장소 메모(`TravelDayEditor.tsx`)와 임장 `TEXT` 답(`PropertyAnswerFields.tsx`)이 한 줄 입력이다(`DESIGN.md` §8.7).
- 로그인 로고는 72px, 카드는 440px다. `DESIGN.md` §15.5는 28px, 400px다.
- 내집찾기의 `--house-global-header: 6rem`(`src/domains/house/styles/house.css`)은 상단 메뉴 높이를 따로 적은 상수다. 상단 메뉴가 바뀌면 직접 고쳐야 한다.
- 내집찾기의 평형 안내("지도·공부 레퍼런스에 적용")가 데스크톱 폭에서는 숨겨진다.
- 모바일 주간 달력은 굵기 600 글자가 약 54%였다는 감사 때의 측정이 마지막 관찰이다.
- 라우트 문서에서 "남음"으로 표시한 항목: INSP-08, HOUSE-03, TREG2-01, TRIP-01, AREA-01, PEDIT-01, NF-03, NF-04, G-16 등.
- 렌더링하지 않아 감사하지 못한 것: 데이터가 있는 여행·나들이 상세, 마법사 2~3단계, 대화상자, 오류·불러오는 중·포커스 상태, 실제 휴대폰.
