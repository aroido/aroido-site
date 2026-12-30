# 눈 오는 마을 엽서와 장면 저장 개발기

- 이슈: https://github.com/aroido/aroido-site/issues/170
- 분류: 개발 경험

## 범위와 근거

- `/Users/macmini/code/snow-village` PR #15의 병합 커밋 `dcadd57`, 직전 `a432077`, 현재 확인 기준 `a97ac3a`를 비교한다. `docs/VIRAL.md`, `src/game.ts`, `src/postcard.ts`, `src/photoPanel.ts`, `tests/e2e/viral-share.spec.ts`를 확인한다.
- 두 커밋의 별도 worktree에서 Vite로 빌드하고 실제 게임 서버를 루프백에서 실행한다. Playwright Chromium의 Pixel 7 프로필로 테스트 닉네임을 입력해 입장하고, 사진 버튼과 장면만 저장 버튼을 조작한다. 직전 빌드 화면 1장 및 현재 빌드 화면 2장을 WebP로 제공한다.
- 엽서는 1200px 캔버스 위에 장면과 맥락을 합성하고, 장면만 저장은 장면을 다시 캡처한다. 파일 받기는 브라우저 다운로드로 확인한다. 실제 기기의 공유 대상과 홍보 성과는 기사에서 주장하지 않는다.

## 완료 기준

- 영어 900~1300단어 및 한국어·일본어·간체·번체 번역. 이미지 3장과 각 언어 캡션, 메타데이터 및 링크 경로 일치.
- 생성 빌드 재실행 무변경, Playwright로 다섯 언어의 글과 목록 커버 확인, 전체 검증 및 Vercel 프리뷰 통과.
