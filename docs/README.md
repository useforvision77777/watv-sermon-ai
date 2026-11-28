# 문서 안내서

이 저장소의 문서는 **필요한 문서만 빠르게 읽도록** 목적별로 나눈다. 루트 문서는 프로젝트의 기준 문서이며, `docs/`는 설계·출처·운영 세부 자료의 색인이다.

## 처음 시작할 때
1. [README](../README.md) — 프로젝트 한눈에 보기
2. [PROJECT](../PROJECT.md) — 목표와 범위
3. [REQUIREMENTS](../REQUIREMENTS.md) — 요구사항과 제약
4. [TODO](../TODO.md) — 현재 작업 상태와 다음 단계

## 작업 유형별 읽을 문서

| 작업 | 필수 문서 | 필요할 때 추가 |
|---|---|---|
| 모든 작업 | PROJECT, REQUIREMENTS, DECISIONS, TODO | 관련 설계/기록 |
| 출처 추가·수집 | [출처 레지스트리](sources/REGISTRY.md), SITE_RESEARCH | 출처별 이용 조건·수집기 설계 |
| 기술 구조·배포 | [아키텍처](architecture/README.md), DECISIONS | 공식 플랫폼 문서 조사 |
| AI 검색·답변 | REQUIREMENTS, DECISIONS | 검색/RAG 설계 및 평가 문서 |
| 오류 수정 | 관련 코드·테스트, TODO | 운영 절차와 변경 이력 |
| 새 결정 | DECISIONS, [ADR 안내](decisions/README.md) | ADR 문서 |
| 배포·복구 | [운영 절차](runbooks/README.md) | 해당 서비스 공식 문서 |

## 문서의 권위 순서
1. 사용자 승인 요구사항 및 현재 결정 기록
2. PROJECT / REQUIREMENTS
3. 세부 아키텍처와 승인된 ADR
4. 조사 기록(SITE_RESEARCH 등)
5. CONVERSATION_LOG와 CHANGELOG

대화 로그는 맥락 보존용이지 현재 요구사항을 덮어쓰는 규범 문서가 아니다. 충돌하면 충돌을 기록하고 사용자 확인을 받는다.

## 문서 작성 규칙
- 한 문서는 한 가지 책임을 가진다.
- 기준 문서에는 현재 유효한 내용만 둔다. 과거 이력은 로그/ADR에 남긴다.
- 조사 결과에는 조사일, 확인한 사실, 미확인 사항, 원본 URL을 기록한다.
- 출처별 사실과 권리 상태를 섞지 않는다.
- 완료 표시는 실제 실행과 검증을 통과한 경우에만 한다.
- 코드·스키마가 생기면 문서는 구현과 동기화하고, 문서만 존재하는 기능은 구현 완료로 표시하지 않는다.

## 새 대화에서 이어가기
- [대화 간 작업 재개 안내](CONTINUATION.md) — 새 대화에 붙여넣을 프롬프트와 저장소 재확인 절차
- [기계 판독 가능한 출처 레지스트리](sources/registry.json) 및 [JSON Schema](sources/schema.json) — 공식 출처 후보와 권리/자동화 게이트
