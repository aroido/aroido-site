# 블로그: The Tutorial Review That Needed a Mouse

- 이슈 [#122](https://github.com/aroido/aroido-site/issues/122)
- 분류 1. AI 코딩 에이전트와 협업
- 제품 꼬치 포차

## 범위

11월 25일 첫 연습 안내를 고치면서 AI 독립 리뷰가 번체 양념 문구의 어순과 마우스 안내의 불일치를 찾은 사례를 영어 글 한 편으로 발행한다. 당시 수정과 검증에서 확인한 범위를 적고, 입력 방식과 언어가 교차하는 화면의 리뷰 방법으로 넓힌다. 기존 공개 커버를 재사용한다.

## 근거

- `/Users/macmini/.codex/memories/MEMORY.md`의 꼬치 포차 제품 개선과 소셜 홍보 활동 Task Group.
- `/Users/macmini/.codex/memories/rollout_summaries/2026-11-24T22-24-43-lbjz-kkochi_pocha_product_social_outreach_2026_11_25.md`의 Task 2. 독립 리뷰, 머지 및 당시 확인한 화면 범위.
- `/Users/macmini/code/kkochi-pocha`의 병합 커밋 `ba182ed` (PR #213)과 `origin/main` `d138a70`. 당시 변경한 `src/i18n/{en,zh-TW}/{coach,game,mouse}.ts`와 현재의 `src/i18n/index.ts`, `src/game/coach.ts`, `e2e/tutorial.spec.ts`를 대조한다.
- 내부 완료율과 개인 데이터는 본문에서 제외한다. 이후 플레이어 행동의 변화는 추정하지 않는다.

## 수용 기준

- 영어 본문 900~1300단어, 제품 링크와 공개 커버 포함.
- 블로그 생성기의 세 번째 실행 무변경, 전체 검증 종료 코드 0.
- PR의 Vercel 검사 및 CLEAN 상태 확인 후 병합한다. 운영 블로그 목록에서 제목을 확인하고 영어·한국어 글과 목록의 HTTP 200을 확인한다.

## 변경 이력

- 2026-12-07. 11월 25일 안내 문구 독립 리뷰를 발행 대상으로 정했다.
