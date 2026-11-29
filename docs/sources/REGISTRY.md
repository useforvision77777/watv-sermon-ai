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

현재 21개 항목은 **공식 출처 후보/식별 레코드**다. 자동 수집 허가를 뜻하지 않는다. 모든 항목의 권리 상태는 미확인이고 `automation_gate=blocked_pending_policy_review`다. WATV 계열 robots/약관/API는 unknown이며, YouTube 14개 채널은 공통 이용약관을 검토하고 공식 Data API 문서를 확인했지만 채널별 권리 허락은 unknown이다. 세부 내용은 `ACCESS_POLICY_REVIEW.md` 참조.


## WATV가 연결한 공식 YouTube 채널

2026-11-29에 [WATV 전체 서비스 페이지](https://watv.org/ko/service/)의 'YouTube 공식 채널' 링크를 열어 14개 고유 채널 URL 핸들을 레지스트리에 추가했다. '꿈나무 놀이터'와 '학생 TV'는 동일한 링크로 연결되어 하나의 레코드로 관리한다.

| 채널명 | 공식 페이지 링크에서 확인한 URL |
|---|---|
| ASEZ WAO 직장인청년봉사단 | https://www.youtube.com/@ASEZWAO |
| ASEZ 대학생 봉사단 | https://www.youtube.com/@ASEZ |
| Church of God TUBE | https://www.youtube.com/@wmscog_tube |
| 고앤컴 | https://www.youtube.com/@wmscog_go_come |
| 교회소개영상 | https://www.youtube.com/@WorldMissionSocietyChurchofGod |
| 그리스도 안상홍님 | https://www.youtube.com/@Ahnsahnghong_official |
| 꿈나무 놀이터 / 학생 TV | https://www.youtube.com/@wmscog_student |
| 사막에 뜨는 별 | https://www.youtube.com/@wmscog_star |
| 새노래 | https://www.youtube.com/@wmscog_newsong |
| 새노래 스트리밍 | https://www.youtube.com/@wmscog_streaming |
| 어머니 하나님 | https://www.youtube.com/@JerusalemMother |
| 전시회 ON | https://www.youtube.com/@wmscog_exhibition |
| 하나님의 교회 미디어 | https://www.youtube.com/@wmscog_media |
| 하나님의교회 세계복음선교협회 | https://www.youtube.com/@WMSCOG |

주의: 위 URL 핸들은 WATV 페이지의 공식 채널 링크 목적지로 확인한 값이다. 일부 YouTube 페이지는 열람 제한으로 페이지 본문을 확인하지 못했다. 불변 channel ID, 영상별 출처, 콘텐츠 유형은 추가 확인 대상이다. 따라서 모든 채널은 권리 상태 unknown 및 자동화 차단으로 등록되어 있으며 수집을 시작하지 않는다.


## robots.txt 1차 확인 기록 (2026-11-29)

- WATV, WATV 가이드, 온라인 예배, 미디어 캐스트, 말씀과 진리 도메인의 `/robots.txt`는 이번 확인 도구에서 열리지 않았다. 이는 robots 규칙이 없거나 허용한다는 뜻이 아니므로 상태를 `unknown`으로 유지한다.
- YouTube 공통 robots.txt는 확인했다. `/api/`, `/feeds/videos.xml`, `/file_download`, `/get_video`, `/get_video_info`, `/youtubei/` 등 일부 경로에 Disallow 지시가 있다. 이는 해당 경로에 대한 지시이며, 다른 페이지 경로가 자동 수집에 허용된다는 의미로 확대 해석하지 않는다.
- 모든 출처의 자동화 게이트는 계속 차단 상태다. robots.txt만으로 저작권·약관·저장·색인·인용·재배포 권한을 결정하지 않는다. YouTube 약관 검토 결과는 `ACCESS_POLICY_REVIEW.md`에 정리했으며, WATV의 약관 상태와 권리 상태는 여전히 unknown이다.


## 2026-11-29 이용약관·API 재조사 보완

- WATV 개인정보 처리방침(https://guide.watv.org/pledge/agreePrivacy.jsp)은 확인했으나 콘텐츠 이용약관이 아니므로 WATV 각 출처의 terms와 rights는 unknown 유지.
- WATV 5개 도메인의 robots.txt 재시도 결과 도구에서 열리지 않음. 파일 부재/허용/금지의 증거가 아니며 모두 unknown.
- WATV 공개 API 문서는 이번 조사에서 확인하지 못함. API 부재를 단정하지 않고 api.status=unknown.
- YouTube 공식 채널 14개는 YouTube 이용약관 및 공식 API/개발자 정책을 검토. 일반 자동화 접근과 스크래핑은 제한되며, 공개 검색엔진의 robots 준수 또는 사전 서면 허가 예외가 명시됨. 미문서화 API 금지, 시청각 콘텐츠 다운로드·백업·캐시·저장은 사전 서면 승인 없이 금지.
- YouTube Data API v3는 공식 문서화된 API지만 자격증명·할당량·개발자 정책을 따라야 하며 콘텐츠 권리자의 재사용 허락을 대체하지 않음.
- 모든 rights 필드 unknown, 모든 automation_gate blocked_pending_policy_review 유지.
