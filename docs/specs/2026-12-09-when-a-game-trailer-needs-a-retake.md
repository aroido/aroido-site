# 꼬치 포차 홍보 영상 현지화와 재녹화

- 이슈 https://github.com/aroido/aroido-site/issues/128
- 분류 홍보

## 범위

- 한 장면의 주문 순서를 다시 맞췄던 사례를 영어 글 900~1300단어로 쓴다.
- 2026-11-06 꼬치 포차 다국어 영상 제작 기록(MEMORY.md의 Kkochi Pocha localized promotional video exports, VGat 작업 요약)과 kkochi-promo/lemo-kkochi의 한국어·번체 메인 영상 최종본을 대조한다.
- 공개 게임을 kkochi-pocha에 설치된 Playwright로 열어 모바일 화면에서 주문이 보이는 플레이 화면을 캡처한다. 당시 영상은 FFmpeg로 프레임을 추출한다. 현재 화면과 과거 최종본을 표기한다.
- 영상 전달 검증과 캠페인 반응을 구분한다. 제작 기록에 없는 홍보 성과는 싣지 않는다.

## 확인 조건

- 게임 화면과 실제 영상 자료를 본문에 표시하고 직접 열어 캡션과 개인정보 노출 여부를 점검한다.
- 세 번째 블로그 생성에서 변경이 없어야 한다. 로컬 Playwright에서 이미지 로딩과 표시를 검사하고 전체 검증과 Vercel 프리뷰를 통과시킨다.

## 확인한 자료

- 공개 영어 게임에서 Pixel 7 설정으로 “Start your stall”을 눌러 첫 주문을 캡처했다. 현재 제품 코드 d138a70의 shared/protocol.ts와 src/screens/home.ts에서 이름 길이 제한을 확인했다.
- 11월 최종 한국어 및 번체 메인 영상의 7초 프레임에서 주문과 화로를 잘라 사용한다. 실패한 촬영본의 전후 비교 자료로 제시하지 않는다.
