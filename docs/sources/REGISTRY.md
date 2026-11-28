# 공식 출처 레지스트리

상태: 초기 시드 / 전체 인벤토리 미완성  
갱신일: 2026-11-29

## 등록 기준
- WATV 공식 웹사이트 또는 공식 서비스 디렉터리에서 직접 연결·소개된 출처인지 확인한다.
- YouTube는 WATV 공식 사이트/서비스 목록에서 채널 링크가 확인된 경우에만 채널 단위로 등록한다.
- 이름에 '하나님의 교회'가 포함된다는 이유만으로 등록하지 않는다.
- 소속이 모호하거나 제3자 재게시인 경우 자동 수집하지 않고 검토 대기한다.
- 출처마다 공식 연결 근거 URL, 확인일, 대상 콘텐츠 유형을 기록한다.

## 초기 출처 시드

| 출처 | URL | 공식 연결 근거 | 대상 | 검증 상태 |
|---|---|---|---|---|
| WATV 한국어 메인 | https://watv.org/ko/ | WATV 자체 도메인 | 기준 출처/서비스 탐색 | 공식 도메인 확인 |
| WATV 전체 서비스 | https://watv.org/ko/service/ | WATV 자체 도메인 | 공식 연결 서비스·채널 발견 | 공식 도메인 확인 |
| WATV 서비스 디렉터리 | https://guide.watv.org/service/index.wmc | WATV 공식 가이드 | 서비스 연결 관계 | 공식 가이드 확인 |
| 설교 목록 | https://watv.org/ko/category/bible-word-ko/sermon-ko/ | WATV 자체 도메인 | 설교 메타데이터 | 공식 도메인 확인 |
| 온라인 예배 | https://worship.watv.org/ | WATV 공식 가이드 서비스 상세 | 예배/영상 메타데이터 | 공식 연결 확인 |
| 미디어 캐스트 | https://watvmedia.org/ | WATV 공식 가이드 서비스 상세 | 영상·설교 메타데이터 | 공식 연결 확인 |
| 말씀과 진리 | https://bible.watv.org/ | WATV 서비스 안내에서 확인 | 성경/말씀 콘텐츠 | 공식 연결 확인 |

## 권리 및 수집 정책 필드
향후 기계 판독 가능한 레지스트리로 옮길 때 다음 필드를 유지한다.
- `source_id`, `canonical_url`, `domain_or_channel_id`
- `organization` (고정값: WMSCOG), `official_evidence_url`, `verified_at`
- `content_types`, `public_access`, `robots_checked_at`
- `terms_url`, `rights_status`, `metadata_storage_allowed`
- `text_storage_allowed`, `media_storage_allowed`, `indexing_allowed`, `quotation_policy`
- `review_status`, `notes`

## 중요 구분
- 공개 접근: 로그인 없이 열람 가능한가?
- 자동 접근: robots.txt/이용약관/기술적 제한이 자동 수집을 허용하는가?
- 저장·색인·인용·재배포: 각각 별도로 확인한다.
- 유튜브에 광고가 붙거나 무료로 재생된다는 사실은 영상 파일의 복제·재배포 허락과 동일하지 않다.

## 제외 및 검토 대기
현재 확인된 동명 타 교단/개인 채널의 구체 목록은 아직 조사하지 않았다. 따라서 자동 수집기는 이 레지스트리에 등록되지 않은 도메인/채널을 기본 거부(deny-by-default)해야 한다.


## 기계 판독 가능한 레지스트리

- 데이터: [registry.json](registry.json)
- JSON Schema: [schema.json](schema.json)
- 스키마 버전: 1.0.0
- 마지막 구조 검증: 2026-11-29 (JSON 파싱, 필수 키, source_id 중복, WMSCOG 범위, 권리 미확인 시 자동 접근 차단 불변조건 확인)

현재 7개 항목은 **공식 출처 후보/식별 레코드**다. 자동 수집 허가를 뜻하지 않는다. 모든 항목의 권리 상태와 robots.txt/약관은 미확인이고 `automation_gate=blocked_pending_policy_review`다. 공식 YouTube 채널 이름이 WATV 서비스 페이지에 나열되어 있는 것은 확인했지만, 채널별 고유 URL/ID와 연결 관계를 직접 확인하지 못해 아직 레지스트리에 넣지 않았다.
