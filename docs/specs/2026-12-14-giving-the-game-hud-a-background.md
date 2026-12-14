# 블로그 개발기 · Giving the Game HUD a Background

- Issue: https://github.com/aroido/aroido-site/issues/132
- Date: 2026-12-14

## 범위

꼬치 포차의 모바일 가독성 제보에서 시작해, 장사 화면의 배경을 어둡게 만드는 과정에서 문구가 잘렸고 좌우 공간을 조정해 해결한 일을 영어로 쓴다. 같은 HUD를 쓰는 솔로 모드에서 변경 전후를 보여 준다.

## 근거와 캡처

- Codex `MEMORY.md`의 「꼬치 포차 타이쿤 HUD 모바일 글자 대비」 및 2026-11-27 작업 요약 `2026-11-27T01-06-49-lIdz-kkochi_pocha_tycoon_text_contrast.md`의 두 작업.
- 제품 저장소 `/Users/macmini/code/kkochi-pocha`의 PR #224, #225와 `src/tycoon/hud.ts`, `src/styles/03-game.css`, `src/styles/06-game-counter.css`, `src/styles/17-tycoon.css`. 현재 기준 `b2f67b2`.
- 제품 로컬 빌드 세 개를 격리하고 Playwright 모바일 뷰포트에서 연습 안내를 본 상태로 혼자 장사의 연습 모드에 진입한다. #225 전 `8845e04`와 적용 후 `de1435d`에서 390px, 현재 빌드에서 320px로 촬영한다. 캡션에서 당시 커밋 재실행과 현재 화면을 구분한다. 공개 제품을 조작해 기록을 만들지 않는다.

## 완료 기준

- 영문 900~1,300단어, 실제 화면 3장과 CSS 발췌, 각 이미지 alt 및 캡션.
- 블로그 생성 결과 무변경까지 재생성하고 Playwright에서 글의 이미지 및 목록 커버 표시를 확인한다. 전체 검증과 Vercel 프리뷰가 통과한 초안 PR을 남긴다.
