---
title: "MCP가 AI 코딩 워크플로에서 바꾸는 것과 바꾸지 않는 것"
date: "2026-03-08T15:00:00+09:00"
excerpt: "MCP가 중요한 이유는 도구 연동을 공유 프로토콜로 바꿔 주기 때문이에요. 다만 표준, 이름 짓기, 승인, 의존성 가시성까지 MCP가 알아서 해결해 주지는 않아요."
slug: "what-mcp-changes-for-ai-coding-workflows"
coverImage: "/assets/vibesmith-community/03-dependencies-en-light.png"
tags:
  - mcp
  - ai-infrastructure
  - workflows
draft: false
---

Model Context Protocol은 과장해서 말하기 쉬워요.

어떤 팀은 MCP가 모든 도구를 상호 운용되게 만들어서 AI 코딩 워크플로를 자동으로 고쳐 줄 것처럼 이야기해요. 너무 낙관적인 기대예요. MCP는 중요하지만, 실제로 해 주는 일은 그보다 범위가 좁고, 구조에 관한 것이에요.

2026년 3월 11일 기준으로 MCP 공식 명세 페이지는 여전히 `2025-06-18`을 현재 프로토콜 버전으로 올려 두고 있어요. 2025-06-18 변경 내역에는 구조화된 도구 출력, 강화된 인가 방침, elicitation, HTTP 흐름용 `MCP-Protocol-Version` 헤더 등이 추가됐어요. Cursor 문서를 보면 MCP가 외부 도구와 데이터를 코딩 루프에 연결하는 실용적인 방법으로 자리 잡아 가고 있어요. GitLab은 이제 Duo 워크플로 안에서 클라이언트와 서버 양쪽으로 MCP를 지원해요.

실제로 큰 변화예요. 하지만 그게 시스템의 전부는 아니에요.

## 한눈에 보기

- MCP는 도구가 기능과 컨텍스트에 연결되는 방식을 표준화해요.
- 팀 정책, 이름 짓기, 리뷰 게이트, 의존성 소유권은 표준화하지 않아요.
- 멀티 저장소 팀에는 프로토콜 상호 운용성 위에 시스템 계층이 여전히 필요해요.

![숨은 결합 경로를 강조해 보여 주는 VibeSmith 의존성 화면](/assets/vibesmith-community/03-dependencies-en-light.png "VibeSmith 의존성 화면")

*MCP는 에이전트가 도구와 컨텍스트에 닿도록 도와줘요. 작업이 저장소 사이를 오갈 때 어떤 의존성을 함께 봐야 하는지까지 자동으로 설명해 주지는 않아요.*

## MCP가 실제로 표준화하는 것

실무에서 보면 MCP는 AI 도구가 외부 기능에 연결하는 공통된 방법이에요.

여기에는 다음이 들어가요.

- 모델이 호출할 수 있는 도구
- 서버가 노출하는 프롬프트와 재사용 가능한 워크플로
- 구조화된 컨텍스트로 읽을 수 있는 리소스
- 경계를 정하는 루트
- 구조화된 사용자 입력을 받는 elicitation 흐름
- 전송과 인가에 대한 기준

이게 중요한 건, 도구 조합이 새로 생길 때마다 따로 짜야 했던 연결 코드가 줄기 때문이에요.

공유 프로토콜이 없으면 연결 하나하나가 일회성 연동 문제가 돼요. 공유 프로토콜이 있으면 한 번 해 둔 연동을 다른 곳에서도 쓰기 쉬워져요.

## MCP가 팀의 실무에서 바꾸는 것

AI 코딩 도구나 에이전트 환경을 여러 개 운영하는 팀에게 MCP는 중요한 세 가지를 개선해 줘요.

### 1. 도구 연결이 특정 도구에 덜 묶여요

Cursor, Claude Code, GitLab Duo가 표준 프로토콜로 외부 시스템과 이야기할 수 있으면, 맞춤 어댑터가 쌓여 있을 때보다 연동 구조를 파악하기가 쉬워요.

### 2. 컨텍스트가 워크플로에 더 가까워져요

링크를 붙여 넣고 구조를 다시 설명하는 대신, 이슈 트래커, 문서, 저장소 데이터, 커스텀 서비스를 도구 환경에 바로 연결할 수 있어요.

### 3. 보안과 승인을 논의하기 쉬워져요

연동이 표준화되는 순간, 팀은 맞춤 연결마다 처음부터 논쟁하던 일을 그만두고 승인, 인증, 경계 정책을 한곳에서 이야기할 수 있어요.

운영 면에서 의미 있는 개선이에요.

## MCP가 해결하지 않는 것

저희에게 가장 중요한 부분이에요.

MCP는 다음을 해결하지 **않아요**.

- 여러 저장소에서 어떤 지침이 기준인지
- 도구 이름, 서버, 권한을 어떻게 표준화할지
- 재사용하는 컴포넌트 중 어떤 것에 숨은 의존성이 있는지
- 제품이나 환경에 따라 배포 게이트가 어떻게 다른지
- 서로 다른 도구가 AI로 만든 변경을 리뷰어가 어떻게 해석해야 하는지

다시 말해 MCP는 상호 운용성을 해결해요. 운영 원칙까지 해결하지는 않아요.

더 새로운 AI 도구를 도입한 뒤에도 많은 팀이 여전히 어수선하다고 느끼는 건 이 차이 때문이에요.

## 운영에서 진짜 질문은 거버넌스예요

MCP를 들이고 나면 거버넌스 질문이 더 구체적으로 바뀌어요.

- 어떤 서버를 허용하는가?
- 어떤 저장소가 어떤 서버 설정을 물려받는가?
- 어떤 도구에 매번 승인이 필요한가?
- 원격 실행이나 백그라운드 실행에서 어떤 데이터 소스까지 허용하는가?
- 한 저장소가 다른 저장소들과 어긋나지 않게 하려면 어떻게 해야 하는가?

이건 프로토콜이 답해 줄 질문이 아니에요. 시스템 설계로 답해야 해요.

## VibeSmith의 자리

저희는 MCP를 최종 해답이 아니라 탄탄한 기반 계층으로 봐요.

저희가 신경 쓰는 계층은 프로토콜 상호 운용성 위에 있어요. 재사용할 표준, 의존성 가시성, 저장소 전체에 일관된 운영 규칙이에요. 팀이 더 많은 도구를 연결할 수 있게 됐는데도 어떤 재사용 요소들이 함께 묶이는지 설명하지 못한다면, 문제는 아직 풀리지 않은 거예요.

그래서 저희가 MCP에 갖는 관심은 실용적이에요. MCP는 연동의 마찰을 낮춰 주기 때문에 중요해요. 하지만 정작 풀어야 할 문제는 여전히 저장소 간 일관성이에요.

## 함께 읽을 글

- [멀티 저장소 팀을 위한 Claude Code 훅과 슬래시 명령](/blog/claude-code-hooks-and-slash-commands-for-multi-repo-teams/)
- [멀티 저장소 팀을 위한 GitLab Duo Agent Platform: 거버넌스가 시작되는 곳](/blog/gitlab-duo-agent-platform-for-multi-repo-teams/)
- [멀티 저장소 AI 코딩이 세 번째 저장소부터 엉키는 이유](/blog/why-multi-repo-ai-coding-gets-messy-after-the-third-repository/)

## 공식 참고 자료

- [MCP 명세 버전 관리](https://modelcontextprotocol.io/specification/)
- [MCP 2025-06-18 변경 내역](https://modelcontextprotocol.io/specification/2025-06-18/changelog)
- [Cursor MCP 문서](https://docs.cursor.com/context/model-context-protocol)
- [GitLab MCP 개요](https://docs.gitlab.com/user/gitlab_duo/model_context_protocol/)
- [GitLab MCP 클라이언트](https://docs.gitlab.com/user/gitlab_duo/model_context_protocol/mcp_clients/)
