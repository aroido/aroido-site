# Hobocode Siri 도움말의 권한 버튼 개발기

- Issue: https://github.com/aroido/aroido-site/issues/125

## 범위

- `content/blog/permission-button-in-a-help-screen.md`에 개발 경험을 다룬 영어 글 한 편을 추가한다.
- Siri 도움말에서 권한 버튼이 예시 그림처럼 보였던 계기와 공통 컴포넌트의 접근성 속성, 기본 버튼 스타일과 독립된 동작 요소를 쓰게 된 이유를 설명한다.
- 시뮬레이터의 버튼 존재·탭 가능 검사를 설명한다. 실기기 VoiceOver 탐색, 시스템 권한 승인, 음성 메모 저장 성공은 이번 사례의 검증 범위에서 제외한다.
- 기존 공개 커버 `assets/hobocode/og.jpg`를 사용하고, 기존 스크립트로 블로그 산출물을 갱신한다.

## 근거

- `/Users/macmini/.codex/memories/MEMORY.md`의 Hobocode Siri Task 2.
- `/Users/macmini/.codex/memories/rollout_summaries/2026-11-30T01-42-55-2FoX-hobocode_siri_one_sentence_and_permission_button.md`의 Task 2와 당시 시뮬레이터 검사 결과.
- `/Users/macmini/code/hobocode`의 PR #494, `origin/develop` (`5d1cb52e`), `ios/App/Features/Notebook/SettingsView.swift`, `ios/Tests/HobocodeUITests/NotebookExplorationUITests.swift`.

## 완료 조건

- 900~1300단어, 한국어·영어 경로에서 같은 영문 본문 제공, 기존 공개 제품 링크와 커버 재사용.
- 세 번째 블로그 빌드에서 차이 없음, 전체 로컬 검증 및 Vercel 검사 통과.
- 운영 블로그 목록과 한·영 글 주소가 HTTP 200을 응답하며 새 제목이 보인다.
