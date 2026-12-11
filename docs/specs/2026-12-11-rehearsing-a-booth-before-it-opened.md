# 블로그 | Rehearsing a Booth That Wasn’t Open Yet

- Issue: https://github.com/aroido/aroido-site/issues/130

## 범위

11월 눈 오는 마을의 순환 부스를 촬영한 사건을 중심으로 영어 글 한 편을 쓴다. 에이전트가 운영 일정 계산과 격리된 게임 화면 재현을 연결한 과정을 설명한다. 사건 당시의 운영 화면과 이번 회차의 재현 화면은 캡션에서 시점을 구별한다.

## 근거와 캡처

- Codex 작업 기록의 11월 5~6일 순환 부스 촬영 요약과 눈 오는 마을 PR #31을 대조한다.
- 눈 오는 마을 `origin/main`의 `server/marketplace.ts`, `shared/marketplace.ts`, `tests/e2e/booth-viral.spec.ts`에서 순환 계산과 실제 게임의 부스 진입 방법을 확인한다.
- 현재 코드의 로컬 서버를 실행한다. Playwright에서 합성 공개 필드 14건을 현행 `pickRotation`에 넣어 연속 두 시간의 API 응답을 만든다. 같은 자리에 배정된 두 부스에 직접 입장해 화면을 캡처한다. 운영 데이터나 실제 신청자는 사용하지 않는다.
- 캡처 화면과 순환 함수 발췌를 본문에 넣는다. Markdown, 목록, RSS, 사이트맵과 다국어 페이지를 생성한다.

## 완료 조건

실제 제품 스크린샷을 직접 확인하고 로컬 생성 페이지에서 이미지가 표시되는지 검사한다. 전체 검증과 Vercel 검사를 통과한 영어 글을 초안 PR로 열어 다음 회차까지 편집 시간을 둔다.
