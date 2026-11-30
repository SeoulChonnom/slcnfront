# 여행 수정

| 항목 | 값 |
|---|---|
| 경로 | `/main/travel/:id/edit`, `/mobile/travel/:id/edit` |
| 페이지 | `src/pages/main/TravelEditPage.tsx`, `src/pages/mobile/TravelEditPage.tsx`, `src/styles/travel-register.css` |
| 확인 상태 | **미확인** |
| 반영 상태 | 개선사항 ID 없음(미확인 화면). 등록 폼과 같은 `FormActionBar`·`RequiredMark`·`FileDropzone`을 쓰지만 실제 데이터로 화면을 보지 않았다 · 확인 필요 |

## 확인하지 못한 이유

운영 계정에 여행 기록이 0건이라 수정할 대상이 없다.

이 문서에는 화면을 보고 찾은 개선사항이 없다.

## 화면을 볼 수 있게 되면 확인할 것

여행 기록하기([04](04-travel-register.md))와 같은 폼을 쓸 것으로 보인다. 등록 화면에서 찾은 문제가 그대로 있는지 본다.

- 하단 고정 버튼 줄이 내용을 덮는가(TREG-01).
- 값이 채워진 상태에서 "여행 기간" 칸이 읽히는가(TREG-03).
- 날짜별 기록 카드가 여러 개일 때 날짜 구분이 잘 보이는가.
- 올린 사진의 미리보기, 순서, 삭제 버튼의 크기.
- 저장하지 않고 나갈 때 경고가 나오는가.
- 삭제 버튼이 저장 버튼보다 눈에 띄지 않는가. 임장 기록 수정에서 이 문제가 있었다([22](22-inspection-visit-edit.md)).
- 모바일에서 상세 셸(뒤로 가기, 하단 메뉴 없음)을 쓰는가.
