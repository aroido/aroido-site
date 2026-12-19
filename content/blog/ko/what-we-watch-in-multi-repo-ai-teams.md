---
title: "Cursor Rules와 AGENTS.md: 팀이 무엇을 어디에 표준화해야 할까"
date: "2026-03-10T10:00:00+09:00"
excerpt: "Cursor Rules와 AGENTS.md는 같은 문제의 서로 다른 부분을 풀어요. 둘을 의도를 갖고 함께 쓰는 팀은 여러 저장소에서 AI 코딩 컨텍스트를 더 오래 유지해요."
slug: "cursor-rules-vs-agents-md"
coverImage: "/assets/vibesmith-community/05-component-detail-en-light.png"
tags:
  - cursor
  - agents-md
  - standards
draft: false
---

팀의 AI 코딩 워크플로를 표준화하려고 할 때 `Cursor Rules`와 `AGENTS.md` 중 무엇을 쓸지는 진짜 질문이 아니에요. 무엇을 도구 전용 컨텍스트 계층에 두고, 무엇을 에이전트가 바뀌어도 그대로 가져갈 수 있게 둘지가 진짜 질문이에요.

저장소를 여러 개 운영하기 시작하면 이 구분이 더 중요해져요.

Cursor 공식 문서는 Rules를 모델 컨텍스트에 포함되는, 계속 유지되고 재사용할 수 있는 지침이라고 설명해요. AGENTS.md 공식 프로젝트는 AGENTS.md를 더 넓은 도구 생태계에서 통하는, 에이전트를 위한 개방형 Markdown 표준이라고 설명해요. GitLab Duo 문서도 이제 Agent Platform 커스터마이징의 일부로, 프로젝트별 컨텍스트에 AGENTS.md를 쓰는 방식을 명시적으로 지원해요.

둘은 경쟁하는 개념이 아니에요. 서로 다른 계층이에요.

## 빠르게 보기

- `AGENTS.md`는 여러 도구에서 통하는 저장소 가이드로 쓸 때 가장 강해요.
- Cursor Rules는 경로를 인식하는 Cursor 전용 구현 제어로 쓸 때 가장 강해요.
- 멀티 저장소 팀은 옮겨 다닐 수 있는 표준과 도구별 동작 사이에 깔끔한 경계가 필요해요.

![연결된 컨텍스트와 메타데이터를 보여 주는 VibeSmith 컴포넌트 상세 화면](/assets/vibesmith-community/05-component-detail-en-light.png "VibeSmith 컴포넌트 상세")

*컨텍스트가 여러 도구와 저장소에서 살아남아야 하는 순간부터, 파일을 어디에 둘지는 문서 취향이 아닌 시스템 차원의 결정이 돼요.*

## Cursor Rules가 잘하는 일

Cursor Rules는 Cursor가 저장소나 하위 디렉터리 안에서 일관되게 동작하길 원할 때 가장 잘 맞아요.

Cursor 문서에 따르면 Rules는 이렇게 쓸 수 있어요.

- 프로젝트 범위로 두고 `.cursor/rules`에서 버전 관리하기
- 사용자 범위로 두고 더 넓은 내 환경에 적용하기
- glob으로 연결하기, 항상 적용하기, 수동으로 호출하기, 에이전트가 요청하게 하기

실제 코드 경로에 아주 구체적인 동작을 붙일 수 있어서 강력해요. 프런트엔드 규칙과 백엔드 규칙을 다르게 둘 수 있어요. 모노레포 패키지마다 지침을 다르게 줄 수 있어요. 항상 켜져 있는 규칙 파일도, 관련 파일이 참조될 때만 켜지는 규칙 파일도 만들 수 있어요.

그래서 Cursor Rules는 도구 전용 제어 계층으로 쓰기 좋아요.

## AGENTS.md가 잘하는 일

AGENTS.md는 다른 문제를 풀어요. AI 코딩 에이전트가 그 프로젝트에서 어떻게 일해야 하는지 설명하는 자리를, 저장소 안의 예측할 수 있는 위치에 마련해 줘요.

AGENTS.md 공식 사이트는 이를 여러 에이전트 생태계에서 쓰이는 단순하고 개방적인 형식이라고 소개해요. GitLab Duo 문서도 AGENTS.md를 프로젝트별 컨텍스트를 제공하는 정식 방법으로 다뤄요. 이 이식성이 AGENTS.md를 쓰는 이유예요.

이런 내용은 대개 AGENTS.md에 두는 편이 나아요.

- 프로젝트 개요와 아키텍처 메모
- 설정 및 테스트 명령
- 리뷰 기준
- 보안 제약
- 배포나 릴리스 때 주의할 점
- IDE 하나에 갇히면 안 되는 사람 팀의 규범

팀이 도구를 바꿔도 계속 쓸 수 있어야 하는 컨텍스트예요.

## 저희의 권장: 둘 다 쓰되 경계를 깔끔하게

저희가 찾은 가장 깔끔한 구성은 이래요.

### AGENTS.md에 둘 것

- 빌드 및 테스트 명령
- 핵심 아키텍처 제약
- 보안과 승인 기준
- 릴리스 및 PR 지침
- 도구가 바뀌어도 남아야 하는 저장소 전체 컨벤션

### Cursor Rules에 둘 것

- 경로별 지침
- Cursor 전용 워크플로
- 범위가 한정된 구현 패턴
- Cursor의 규칙 매칭 동작에 기대는 재사용 프롬프트
- 특정 폴더나 작업 안에서만 적용돼야 하는 지침

이 계층들이 섞여서 어느 파일이 기준인지 아무도 모르게 되면 그때 문제가 생겨요.

## 멀티 저장소 팀에서 더 중요한 이유

저장소가 하나라면 컨텍스트 체계가 지저분해도 돌아가긴 해요. 멀티 저장소 환경에서는 예측할 수 있는 방식으로 무너져요.

- 한 저장소에는 갱신된 Cursor 규칙이 있는데 다른 저장소에는 없어요
- AGENTS.md와 도구 전용 규칙이 서로 다른 말을 해요
- 새 저장소가 파일 하나만 물려받고 나머지는 빠뜨려요
- 리뷰어는 변경이 정책을 어긴 건지 로컬 설정이 달랐을 뿐인지 구분하지 못해요

그래서 저희는 내용뿐 아니라 파일을 두는 위치도 표준으로 정해요.

## 저희가 선호하는 운영 모델

여러 저장소에 걸쳐 일하는 팀이라면 저희는 계층형 모델을 선호해요.

1. 에이전트와 도구가 달라져도 통하는 저장소 가이드는 `AGENTS.md`
2. 워크플로 특화는 `.cursor/rules`나 `.claude/commands` 같은 도구별 파일
3. 여러 저장소의 인벤토리, 재사용, 의존성 추적, 롤아웃 규율은 더 상위의 시스템

세 번째 계층이 VibeSmith가 쓰이는 자리예요. 팀이 지침과 컴포넌트를 여러 저장소에서 재사용하기 시작하면 프롬프트 품질만의 문제가 아니게 돼요. 시스템 전체가 얼마나 잘 보이느냐의 문제가 돼요.

지금 워크플로가 '진짜' 지침이 어디 있는지 기억하는 담당자 한 사람에게 여전히 기대고 있다면, 그 표준은 아직 오래가기 어려워요.

## 함께 읽을 글

- [멀티 저장소 AI 코딩이 세 번째 저장소부터 지저분해지는 이유](/blog/why-multi-repo-ai-coding-gets-messy-after-the-third-repository/)
- [멀티 저장소 팀을 위한 Claude Code Hooks와 슬래시 커맨드](/blog/claude-code-hooks-and-slash-commands-for-multi-repo-teams/)
- [멀티 저장소 팀을 위한 GitLab Duo Agent Platform: 거버넌스가 시작되는 지점](/blog/gitlab-duo-agent-platform-for-multi-repo-teams/)

## 공식 참고 자료

- [Cursor Rules](https://docs.cursor.com/en/context/rules)
- [AGENTS.md 공식 프로젝트](https://agents.md/)
- [AGENTS.md에 관한 GitLab Duo 문서](https://docs.gitlab.com/development/documentation/agents_md/)
- [GitLab Duo Agent Platform 커스터마이징](https://docs.gitlab.com/user/duo_agent_platform/)
