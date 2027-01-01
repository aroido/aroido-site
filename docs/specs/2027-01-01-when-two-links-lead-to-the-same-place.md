# 유행계보 중복 카드 판정과 되돌리기 개발기

- Issue: https://github.com/aroido/aroido-site/issues/179
- 분류: AI 협업
- 변경: 영어 글 한 편과 한국어·일본어·간체·번체 번역, 정적 블로그 산출물.

## 근거

- Codex 작업 기록의 유행계보 12월 17일 중복 카드 회고와 해당 회차의 판정, 되돌리기 백업 및 완료 기록을 대조한다.
- 제품 로컬 작업 폴더 `Documents/Codex/2026-10-30/new-chat-3/outputs/yuhaeng-gyebo/`의 `work/run-20261217-223057/`과 현행 `scripts/gyebo.py`의 `cmd_rollback_new`, `scripts/maintenance_runner.py`의 `cmd_daily_complete`를 근거로 쓴다.
- 기존 주소, 후보 주소와 제작자 정보 없이 당시 두 판정의 근거를 본문 목록으로 정리한다. 현행 코드의 되돌리기 조건을 의사코드로 보여 준다. 자동 중복 검출이 배포되었다는 주장은 하지 않는다.

## 화면과 검증

- Playwright에서 공개 유행계보의 영어 UI로 바꿔 현재 화면의 제목, 탐색, 검색을 캡처한다. 외부 카드 영역을 프레임에서 제외해 WebP로 저장한다.
- 글과 번역에서 동일 이미지, 링크, 코드 블록을 사용한다. 로컬 정적 페이지의 다섯 언어 본문과 목록 커버를 Playwright에서 로드하고, 생성 무변경 및 전체 검증을 확인한다.
