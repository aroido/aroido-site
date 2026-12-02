# 블로그: When a Two-Star Result Needs a Next Step

- Issue: https://github.com/aroido/aroido-site/issues/107
- Date: 2026-12-02

## 범위

이전 AI 협업·Hobocode 편 다음으로 개발·꼬치 포차 사례를 다룬다. 최고 별점이 없던 원인을 추적한 뒤 타이쿤 시즌 결과 화면에 행동 안내를 추가한 경험을 영어 글 한 편으로 발행한다. 기존 공개 링크 미리보기 이미지를 재사용한다.

## 근거

- `/Users/macmini/.codex/memories/MEMORY.md`의 11월 30일 꼬치 포차 타이쿤 별점 진단과 결과 안내 Task Group.
- `/Users/macmini/.codex/memories/rollout_summaries/2026-11-30T07-59-06-Vx5x-kkochi_threads_tycoon_star_guidance.md`의 시즌 결과 진단과 배포 기록.
- `/Users/macmini/code/kkochi-pocha`의 `origin/main` (6280783)에 있는 `shared/tycoon.ts`, `server/tycoon.ts`, `server/tycoons.ts`, `server/stats-tycoon.ts`, `src/tycoon/views.ts`, `src/i18n/en/tycoon.ts` 및 제품 PR #234. 진단은 11월 30일 당시 관측으로 한정한다. 공개 글의 계산 예시는 가상 점수로 표시하고 배포 후 플레이 개선 효과는 주장하지 않는다.

## 완료 기준

- 공개 금지 정보를 제외한 900~1300단어 영어 본문, 첫 제품 언급에 링크, 기존 블로그 형식과 발행 메타데이터.
- 세 번째 정적 생성 결과가 변경 없이 재현되고 전체 로컬 검사가 통과한다.
- GitHub PR의 Vercel 검사와 병합 조건을 충족한 뒤 운영 블로그 목록과 영어·한국어 경로의 제목 및 HTTP 200을 확인한다.
