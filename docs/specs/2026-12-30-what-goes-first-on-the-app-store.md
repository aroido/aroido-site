# 호보코드 앱스토어 스크린샷 순서 회고

- Issue: https://github.com/aroido/aroido-site/issues/172
- 날짜: 2026-12-30

## 범위

호보코드 0.1.9의 한국 앱스토어 기본 페이지와 공개 메모용 맞춤 페이지 초안에서 같은 화면을 다르게 배치한 이유를 영어 글 한 편과 네 언어 번역에 담는다. 페이지별 유입·전환 효과는 주장하지 않는다.

## 근거와 이미지

- 호보코드 저장소 `docs/marketing/app-store.md`의 0.1.9 한국어 스토어 이미지 절과 `docs/marketing/progress.md`의 11월 27일 준비 기록으로 두 배열을 대조한다.
- `docs/marketing/posts.md`의 0.1.9 캐러셀 초안에서 촬영용 가상 데이터와 미게시 상태를 확인한다.
- 당시 iOS Debug 시뮬레이터 빌드 `b508d02f`의 공개 메모 지도와 읽기 화면을 재사용한다. 보관 위치는 작업 자료 `hobocode-0.1.9-store/raw/`이다. WebP로 변환하고 가상 데이터임을 캡션에 밝힌다.
- 호보코드 `origin/main`의 `ios/App/Features/PublicMemo/PublicMemoViews.swift`와 제품 소개 페이지로 지도·읽기·스크랩 설명을 확인한다.

## 완료 조건

- 영어 900~1300단어와 한국어·일본어·간체·번체 번역, 실제 화면 2장과 순서 비교 목록.
- 빌드 재실행 무변경, 전체 검증 종료 0, Playwright 5개 언어 본문 이미지와 목록 커버 표시, Vercel 프리뷰 성공.
- 2026-12-30 초안 PR을 연다.
