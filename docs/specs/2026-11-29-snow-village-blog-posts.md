# 블로그: 눈 오는 마을 개발기 2편 (2026-11-29)

- Issue: https://github.com/aroido/aroido-site/issues/98

## 배경
aroido.com 애드센스 검토 중 블로그 보강 2차. 1차는 꼬치 포차 4편(#96)이다.

## 변경
1. `content/blog/`에 영어 글 2편 추가
   - honest-promotion-booths-in-a-multiplayer-park
   - limits-that-keep-a-shared-snow-park-tidy
2. 커버 이미지로 눈 오는 마을 링크 미리보기 그림을 `assets/snow-village/winter-market.png`에 둔다.
3. `node scripts/build-blog.mjs`로 산출물을 다시 만든다.

## 근거와 제외
- snow-village README에 있는 사실만 쓴다. 내부 지표 수치는 쓰지 않는다.
- 강화몬(비공식 팬게임)은 저작권 정책 위험 때문에 블로그 주제에서 제외한다.

## 검증
- `./scripts/run-ai-verify --mode full`
- 배포 후 새 글 주소 응답 확인
