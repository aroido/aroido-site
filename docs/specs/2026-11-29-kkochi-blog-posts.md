# 블로그: 꼬치 포차 개발기 4편 (2026-11-29)

- Issue: https://github.com/aroido/aroido-site/issues/96

## 배경
aroido.com 애드센스 사이트 검토(2026-11-29 신청) 중 사이트의 독자적인 콘텐츠를 보강한다. 기존 블로그 글은 2026-03에 쓴 7편이다.

## 변경
1. `content/blog/`에 영어 글 4편을 추가한다(블로그 v1 규칙에 따라 본문은 영어만).
   - server-judged-party-game-without-lag
   - shipping-a-browser-game-in-seven-languages
   - counting-only-real-players
   - fair-surprises-in-a-real-time-race
2. 커버 이미지로 꼬치 포차 영어 링크 미리보기 그림을 `assets/kkochi-pocha/og-en.png`에 둔다.
3. `node scripts/build-blog.mjs`로 블로그·다국어 블로그·RSS·sitemap을 다시 만든다.

## 근거와 제외
- 내용은 kkochi-pocha 저장소의 README와 코드(src/game/play.ts의 ack 처리, tests/no-hardcoded-text.test.ts 등)에 있는 사실만 쓴다.
- 방문·전환·재방문 같은 내부 지표 수치와 비밀값·쿠키 이름은 쓰지 않는다.

## 검증
- `./scripts/run-ai-verify --mode full`
- 배포 후 `https://aroido.com/blog/`와 새 글 주소의 응답 확인
