# 블로그: 열 번째 손님 뒤에 만든 마감 선택

- Issue: https://github.com/aroido/aroido-site/issues/162
- 2026-12-21: 개발 사례 한 편과 네 언어 번역을 추가한다.

## 편집 범위

오늘의 장사 첫 판에서 결과 화면 없이 떠난 기록을 살펴보고, 별도 강제 종료 대신 기존 강화 선택에 중간 정산과 선택 마감을 넣은 과정을 쓴다. 12월 8~14일의 첫 판 분석을 요약하고, 실험 대상과 측정 결과를 구분한다. 개인 데이터 및 실제 매출은 공개하지 않는다.

## 근거와 화면

- 꼬치 포차 PR #241, 변경 d49614a, 현행 origin/main 0fd7f69의 `src/game/wrap.ts`, `src/game/overlay.ts`, `src/game/solo-run.ts`, `docs/analytics.md`, `e2e/wrap.spec.ts`.
- 현행 제품을 로컬 실행해 Playwright Chromium Pixel 7 프로필에서 한국어로 실제 플레이했다. 열 번째 손님 뒤 정산 미표시·표시 화면과 마감 뒤 결과 화면을 사용한다. 결과 화면은 순위표 위까지만 잘라 사용한다.
- 제품 확인: `playwright test e2e/wrap.spec.ts --project=android` 2개 통과. 두 집단 및 마감 후 결과와 이벤트 검증.

## 확인 기준

영어 900~1300단어, 동일 경로와 본문 구조의 네 번역, WebP 3장, 5개 언어 로컬 Playwright 표시, 반복 생성 무변경, 전체 검증 종료 0, GitHub 초안 PR의 Vercel 성공.
