# 블로그 · The Phone-Sized Test That Changed Two Words

- 이슈 [#138](https://github.com/aroido/aroido-site/issues/138)
- 주제 분류 1 · AI 협업에서 변경과 검증 결과의 범위를 기록하는 법
- 2026-12-18 · 눈 오는 마을 현지화 중 영어 과제 표시가 잘렸던 사례를 영어 글 한 편으로 작성한다.

## 근거와 캡처

- 눈 오는 마을 [PR #22](https://github.com/aroido/snow-village/pull/22)의 검증 기록, 병합 8650f8e, 수정 전 fd8f12a와 수정 ee79c963의 `src/game.ts`.
- 현행 main a97ac3a의 `src/game.ts`, `tests/e2e/i18n.spec.ts`, `playwright.config.ts`를 대조한다.
- 제품 저장소 `/Users/macmini/code/snow-village`의 Playwright WebKit으로 분리한 두 역사적 빌드에서 실제 서버에 입장한다. 과거 두 커밋은 320 CSS px, 수정 커밋은 추가로 375 CSS px에서도 캡처한다. 혼자 입장한 로컬 실행의 기본 과제와 생성된 캐릭터 이름만 공개한다.
- 과거 작업의 검증 기록과 이번 재현을 구분한다. 좁은 화면에서 과제명과 진행 숫자가 각각 표시되는지 설명하고 공개 배포·실기기 재현으로 해석하지 않는다.

## 완료 조건

- 영어 본문 900~1300단어, 화면 3장 및 문구·측정 표기, 대체 텍스트와 캡션.
- 이미지 직접 확인, 생성기 무변경, 현지화 블로그 경로 이미지 및 목록 커버 Playwright 확인, 전체 검증 종료 코드 0, 초안 Vercel 성공.
