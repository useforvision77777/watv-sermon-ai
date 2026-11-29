# WATV Sermon AI

WATV 설교 자료를 출처와 함께 정리·검색하고, 원문 근거를 찾아 보여주는 개인용 웹 아카이브 프로젝트입니다.

## 목표
- 공개적으로 접근 가능한 설교 자료와 메타데이터를 가능한 범위에서 수집합니다.
- 제목·주제·성경 구절·키워드로 검색할 수 있게 합니다.
- 질문에 답할 때 관련 설교의 실제 원문 구절과 출처 링크를 우선 제시합니다.
- 신규 자료와 변경 사항을 주기적으로 확인하고 기록합니다.

## 핵심 운영 원칙
1. **설교 원문은 기준:** 임의 수정·왜곡·추측 금지.
2. **AI는 근거에 종속:** 설교에서 확인되는 내용만 답하고, 근거가 없으면 없다고 답합니다.
3. **AI 작업 방식은 개선:** 매 작업에서 최신 근거 확인, 실행, 테스트, 오류 분석, 재발 방지를 반복합니다.
4. **개선의 한계는 투명하게:** 기반 모델 자체를 재학습한다고 주장하지 않습니다. 지속적 개선은 문서·코드·테스트·로그와 재확인 절차로 구현합니다.
5. **대화는 프로젝트 중심으로 기록:** 결정·요구사항·작업 결과·오류·다음 단계를 요약하며, 대화 전문이나 비밀·민감정보는 무차별 저장하지 않습니다.
6. **저작권 준수:** 허용된 범위에서만 원문과 미디어를 저장·재배포합니다.
7. **무료 운영 지향:** 유료 API나 유료 인프라에 의존하지 않는 구조를 우선 검토합니다. 무료 서비스의 사용량 제한과 변경 가능성은 문서화합니다.
8. **기술적 판단의 독립성:** 사용자 제공 정보와 AI의 제안을 모두 검증 대상으로 삼고, 기술 선택은 근거·비교·테스트를 통해 결정합니다.

## MVP 미리보기 코드
- [메타데이터 중심 모바일 웹 앱 소스](app/)
- [MVP 설계 및 범위](docs/architecture/MVP.md)
- [설교 메타데이터 스키마](docs/data/sermon-metadata.schema.json)

## 문서 안내
- [문서 구조 및 작업별 읽기 안내](docs/README.md)
- [아키텍처 설계 기준](docs/architecture/README.md)
- [공식 출처 레지스트리](docs/sources/REGISTRY.md)
- [ADR 결정 기록 안내](docs/decisions/README.md)
- [운영 절차 안내](docs/runbooks/README.md)
- [설교 메타데이터 수동 등록·검수 절차](docs/runbooks/MANUAL_METADATA.md)\n- [메타데이터 수집기 운영 절차](docs/runbooks/METADATA_COLLECTOR.md)
- [모바일 브라우저 및 접근성 QA](docs/runbooks/MOBILE_QA.md)
- [실제 Android/iOS 기기 QA 시나리오](docs/runbooks/DEVICE_QA.md)
- [공개 배포 전 점검표](docs/runbooks/PUBLIC_RELEASE_CHECKLIST.md)

## 운영 및 기록
- [운영 및 재귀적 개선 프로토콜](OPERATING_SYSTEM.md)
- [WATV 사이트 조사 기록](SITE_RESEARCH.md)
- [프로젝트 대화 및 작업 로그](CONVERSATION_LOG.md)
- [프로젝트 개요](PROJECT.md)
- [요구사항](REQUIREMENTS.md)
- [결정 기록](DECISIONS.md)
- [인터뷰 기록](INTERVIEW.md)
- [할 일](TODO.md)
- [변경 기록](CHANGELOG.md)

## 현재 상태
메타데이터만 검색하는 정적 모바일 웹 MVP 소스가 추가되었습니다. 수동 등록·검수 절차와 Node.js 메타데이터 테스트가 포함됩니다. Playwright/axe 기반 Chromium QA는 GitHub Actions 실행 #6에서 7개 브라우저 테스트가 통과했습니다. 실제 Android/iOS 기기 및 TalkBack/VoiceOver 검증은 별도 실행 기록이 필요하며 아직 완료된 것으로 간주하지 않습니다. 실제 기기 테스트 시나리오와 공개 배포 전 점검표를 문서화했습니다. GitHub Pages는 아직 활성화되지 않았으며, 정책 게이트가 적용된 메타데이터 수집기와 검증 테스트가 추가되었습니다. WATV 자동 접근 게이트는 차단 상태이므로 실제 자동 수집은 아직 실행되지 않았습니다. DB·전문 검색/RAG·AI 답변은 구현 전입니다.

## 자료 출처
- WATV 설교 카테고리: https://watv.org/ko/category/bible-word-ko/sermon-ko/

이 프로젝트는 해당 웹사이트와 공식 단체가 운영하거나 승인한 서비스가 아닙니다. 상표·저작권 및 콘텐츠 이용 조건을 존중합니다.


## 대화 간 지속 작업
프로젝트에 중요한 결정·검증 결과·작업 상태는 매번 별도 요청을 기다리지 않고 선별해 문서화합니다. 모든 대화 전문을 저장하지 않으며, 민감정보와 일회성 대화는 제외합니다. 새 대화는 [이어가기 안내](docs/CONTINUATION.md)의 프롬프트로 재개할 수 있습니다.
