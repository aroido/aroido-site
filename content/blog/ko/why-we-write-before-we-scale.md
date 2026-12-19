---
title: "멀티 저장소 팀을 위한 GitLab Duo Agent Platform: 거버넌스가 시작되는 지점"
date: "2026-03-06T09:30:00+09:00"
excerpt: "GitLab Duo Agent Platform은 에이전트, 플로, AGENTS.md 커스터마이징, MCP, 라이프사이클 통합을 더 가까이 묶어요. 멀티 저장소 팀에게 이건 거버넌스의 끝이 아니고 시작이에요."
slug: "gitlab-duo-agent-platform-for-multi-repo-teams"
coverImage: "/assets/vibesmith-community/02-components-en-light.png"
tags:
  - gitlab-duo
  - governance
  - multi-repo
draft: false
---

GitLab의 현재 Duo Agent Platform 문서가 흥미로운 건, 논의의 중심을 채팅 하나로 받는 도움에서 더 온전한 운영 환경으로 옮겨 놓기 때문이에요. 에이전트, 플로, AI 카탈로그, 커스텀 규칙, AGENTS.md 파일, MCP 클라이언트, MCP 서버 지원, 지식 그래프 기능이 여기에 들어가요.

저장소가 여러 개인 팀에게 이 변화가 중요한 이유는, AI 코딩 시스템이 대개 거버넌스에서 무너지기 때문이에요.

"에이전트가 코드를 쓸 수 있는가?"가 문제인 경우는 드물어요. 에이전트를 둘러싼 시스템이 여러 저장소, 리뷰어, 릴리스 경로에 걸쳐 동작을 읽을 수 있게 유지하느냐가 문제예요.

## 빠르게 보기

- GitLab Duo Agent Platform은 AI의 동작을 딜리버리 라이프사이클 가까이로 끌어온다는 점에서 의미가 있어요.
- 플랫폼 거버넌스는 도움이 되지만, 팀이 일관성을 유지하느냐는 여전히 저장소 수준의 표준이 결정해요.
- 멀티 저장소 팀에는 여전히 인벤토리, 의존성 가시성, 저장소 간 롤아웃 규율이 필요해요.

![재사용 표준과 릴리스 영향을 보여 주는 VibeSmith 워크플로 일러스트](/assets/vibesmith/release-impact.svg "VibeSmith 릴리스 영향")

*플랫폼 거버넌스는 도움이 되지만, 표준이 구현 단계에서 실제로 살아남느냐는 여전히 저장소 수준의 현실이 결정해요.*

## GitLab이 지금 내놓고 있는 것

GitLab의 현재 문서에 따르면 Duo Agent Platform은 소프트웨어 개발 라이프사이클 전반에 여러 어시스턴트를 심어 둔 AI 네이티브 환경이에요.

문서에 나온 기능은 이래요.

- 에이전틱 채팅
- 기본, 커스텀, 외부 에이전트
- 멀티 에이전트 작업 실행을 위한 플로
- AI 카탈로그
- 커스텀 규칙과 AGENTS.md 기반 프로젝트 컨텍스트
- 외부 도구용 MCP 클라이언트
- 외부 AI 도구를 GitLab에 다시 연결하는 MCP 서버
- 코드를 더 깊이 이해하게 해 주는 지식 그래프

GitLab 문서는 GitLab 18.8 이상에서는 베타 및 실험 플래그에 기대지 말고 Agent Platform을 직접 켜야 한다고도 적고 있어요.

그러니 이건 연구용 데모 수준이 아니에요. 분명한 관점을 가진 거버넌스 환경이에요.

## 이것이 실제로 진전인 이유

저장소가 여러 개인 팀에게 GitLab의 방향이 중요한 건 라이프사이클, 권한, 에이전트 동작을 서로 더 가까이 가져오기 때문이에요.

몇 가지는 바로 나아져요.

### 대화가 실제 딜리버리에 가까워져요

AI 코딩을 별도의 채팅 제품으로 다루지 않고, 플랫폼이 이슈, 머지 리퀘스트, CI/CD, 프로젝트 컨텍스트 가까이에 자리해요.

### 팀별 동작을 논의하기 쉬워져요

커스텀 에이전트, AGENTS.md 지원, 코드 리뷰 지침이 모두 팀이 기대하는 바를 더 의도적으로 적어 둘 자리를 만들어 줘요.

### 외부 컨텍스트가 덜 임시방편이 돼요

MCP 클라이언트와 서버가 있으면 매번 통합 방식을 새로 만들지 않고도 주변 툴체인을 연결하기 쉬워요.

의미 있는 진전이에요.

## 하지만 거버넌스는 플랫폼 계층에서 끝나지 않아요

저희가 계속 돌아오게 되는 대목이에요.

플랫폼은 컨트롤 플레인을 제공할 수 있지만, 다음 문제를 저절로 풀어 주지는 않아요.

- 어느 저장소 표준이 기준인지
- 어떤 재사용 자산이 함께 묶여야 하는지
- 복사한 컴포넌트와 함께 어떤 의존성이 따라가야 하는지
- 저장소마다 다른 규칙 중 어떤 것이 타당한 이유로 다르고, 어떤 것이 우연한 드리프트인지
- 여러 저장소와 에이전트 환경에 걸쳐 무엇이 바뀌었는지 리뷰어가 어떻게 빨리 파악하는지

그래서 플랫폼 거버넌스와 저장소별 표준이 함께 작동해야 해요.

## AGENTS.md와 MCP는 유용하지만 그것만으로는 부족해요

GitLab은 Agent Platform 안에서 AGENTS.md와 MCP 관련 워크플로를 명시적으로 지원해요. 저희는 이게 맞는 방향이라고 생각해요.

하지만 이 도구들에는 주변을 받쳐 주는 일관된 인벤토리가 필요해요.

- 저장소 가이드는 어디에 저장돼 있는가?
- 어떤 에이전트 지침이 도구가 바뀌어도 그대로 쓸 수 있는가?
- 특정 워크플로에 어떤 MCP 연결이 필요한가?
- 무엇이 모든 저장소에 공유되고, 무엇이 한 제품에만 적용되는가?

이 인벤토리가 없으면 팀은 여전히 저장소마다 제각각 맞는 고립된 섬들을 갖게 돼요.

## 스택 안에서 GitLab Duo를 바라보는 방식

멀티 저장소 팀이라면 저희는 스택을 이렇게 봐요.

1. 라이프사이클 통합, 거버넌스 환경, 승인 컨텍스트는 GitLab Duo Agent Platform
2. 저장소 안의 동작은 AGENTS.md, Cursor Rules, Claude Code 훅, 커맨드 같은 저장소별 파일
3. 재사용 자산, 의존성, 롤아웃 기준을 한곳에서 보여 주는 저장소 간 운영 계층

세 번째 계층이 VibeSmith가 겨냥하는 제품 문제예요.

저희가 GitLab Duo에 관심을 두는 건 거버넌스를 더 구체적으로 만들어 주기 때문이에요. 하지만 가장 어려운 부분은 여전히 한 단계 아래에 있어요. 서로 다른 속도로 변하는 저장소들에서 재사용 표준을 일관되게 유지하는 일이에요.

## 함께 읽을 글

- [MCP가 AI 코딩 워크플로에서 바꾸는 것과 바꾸지 않는 것](/blog/what-mcp-changes-for-ai-coding-workflows/)
- [Cursor Rules와 AGENTS.md: 팀이 무엇을 어디에 표준화해야 할까](/blog/cursor-rules-vs-agents-md/)
- [멀티 저장소 AI 코딩이 세 번째 저장소부터 지저분해지는 이유](/blog/why-multi-repo-ai-coding-gets-messy-after-the-third-repository/)

## 공식 참고 자료

- [GitLab Duo Agent Platform](https://docs.gitlab.com/user/duo_agent_platform/)
- [GitLab Duo 에이전트](https://docs.gitlab.com/user/duo_agent_platform/agents/)
- [GitLab Duo Agent Platform 시작하기](https://docs.gitlab.com/user/get_started/get_started_agent_platform/)
- [GitLab MCP 개요](https://docs.gitlab.com/user/gitlab_duo/model_context_protocol/)
- [GitLab Knowledge Graph](https://docs.gitlab.com/user/project/repository/knowledge_graph/)
