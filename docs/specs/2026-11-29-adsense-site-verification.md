# 애드센스 사이트 확인 (2026-11-29)

- Issue: https://github.com/aroido/aroido-site/issues/94
- 게시자: pub-3754887896850155 (close1021 계정, 개인, AdMob과 같은 게시자 계정)

## 배경
꼬치 포차(kkochi.aroido.com)에 웹 광고를 붙이려고 애드센스를 신청했다. 애드센스 사이트 목록은 서브도메인을 받지 않아 루트 aroido.com으로 등록했다. 루트가 승인되면 서브도메인에도 광고를 게재할 수 있다.

## 변경
1. 루트 `ads.txt`: `google.com, pub-3754887896850155, DIRECT, f08c47fec0942fa0` (기존 `app-ads.txt`와 같은 줄).
2. 애드센스 코드 스니펫(`adsbygoogle.js?client=ca-pub-3754887896850155`)을 GA가 있는 메인 사이트 원본 페이지 7개와 `scripts/build-blog.mjs` 템플릿의 GA 블록 바로 뒤에 넣는다. 다국어·블로그 출력은 생성 스크립트로 다시 만든다.
3. `/privacy/` 사이트 개인정보 처리방침을 `STATIC_I18N_ROUTES`에 추가하고 문구는 `i18n/messages.json`의 `site_privacy_*` 키로 4개 언어를 둔다. 애드센스 정책의 필수 고지(제3자 공급업체의 쿠키 사용, Google 광고 쿠키, 광고 설정·aboutads.info 거부)를 포함한다.
4. 문의 페이지에 방침 링크를 둔다.

## 제외
앱별 개인정보·지원 페이지에는 광고 코드를 넣지 않는다. 각 앱 방침이 사이트 광고를 다루지 않기 때문이다.

## 검증
- `./scripts/run-ai-verify --mode full`
- 배포 후 `https://aroido.com/ads.txt`, 홈 `<head>` 스니펫, `/privacy/`와 `/ko/privacy/` 응답 확인

