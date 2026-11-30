# 블로그: Hobocode 지도 QA에서 AI 에이전트의 검증 범위 구분

- Issue: https://github.com/aroido/aroido-site/issues/102
- 작성일: 2026-11-30

## 범위

- AI 협업 분류의 영어 글 한 편을 추가한다. 최근 게시글의 눈 오는 마을 게임 설계와 프로젝트 및 분류를 달리한다.
- 2026-10-27 Hobocode 지도 QA를 중심으로 에이전트별 작업 범위, 확대 글자 관찰, 지도 제스처와 스크린 리더 실기기 검증에 남은 질문을 다룬다.
- 제품 공개 OG 이미지인 `hobocode/media/og.jpg`를 `assets/hobocode/og.jpg`로 복사한다.
- 현재 앱 출시 상태나 과거 관찰의 수정 여부는 단정하지 않는다.

## 근거

- Codex 작업 기록 `memories/MEMORY.md`의 “Hobocode map provider privacy publication and accessibility” Task 2.
- `memories/rollout_summaries/2026-10-27T03-54-03-BP1K-map_ops_privacy_publication_accessibility.md`의 Task 3. 병렬 점검, 각 플랫폼의 확대 글자 관찰, 지원하지 않는 입력 및 미실행 항목을 확인했다.
- Hobocode 저장소의 통합 QA 이슈 #402. 현재 코드는 `hobocode` 저장소의 `origin/develop`에서 확인했다. Android의 `android/app/src/main/kotlin/dev/hobocode/app/core/MapProvider.kt`와 iOS의 `ios/App/Services/DisplayMapPolicy.swift`, `ios/App/Services/DisplayMapRuntime.swift`는 지도 공급자 선택과 카메라 경로를 설명하는 데 사용했다.
- 제품 설명과 대표 이미지의 출처는 이 저장소의 `hobocode/index.html`과 `hobocode/media/og.jpg`다.

## 완료 조건

- 900~1300단어의 영어 원고 한 편을 게시하고 기존 블로그 생성 형식을 따른다.
- 생성 파일이 재빌드에서 바뀌지 않고 전체 검증이 통과한다. PR에 검증 결과를 남긴다.
- 병합 후 운영 목록과 영어·한국어 경로가 200을 반환하고 새 제목이 표시된다.
