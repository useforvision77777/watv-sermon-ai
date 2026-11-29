# WATV 설교 사이트 1차 조사

- 조사일: 2026-11-29
- 대상 목록: https://watv.org/ko/category/bible-word-ko/sermon-ko/
- 대표 상세 페이지: https://watv.org/ko/bible_word/gods-called-ones/
- 조사 방식: 공개 웹페이지 열람 및 공식 WATV 안내 페이지 확인
- 주의: 이번 조사는 공개 페이지의 관찰 기록이며, 크롤링 허가나 전체 수집 가능성을 의미하지 않는다.

## 1. 목록 페이지에서 관찰한 구조

확인된 요소:
- 페이지 제목: 설교
- 소개 문구
- '이달의 설교' 영역
- 각 항목의 설교 제목과 상세 페이지 링크
- 목록 카드/항목에 설교 소개 및 일부 본문 발췌
- 목록에 여러 설교가 연속으로 노출됨

2026-11-29 열람 시 목록에 노출된 예시:
- 하나님의 부르심을 입은 자들
- 행위대로 갚으시는 하나님
- 우리는 어디서 왔고 어디로 가는가
- 영원한 고향
- 하나님의 교회가 왜 정통 교회인가
- 영혼의 구원, 영생을 찾으라
- 죄악의 낙과 천국의 낙

이 목록은 관찰 시점의 일부 예시일 뿐, 전체 설교 수나 페이지네이션 범위를 뜻하지 않는다.

## 2. 상세 페이지에서 관찰한 구조

대표 상세 페이지 '하나님의 부르심을 입은 자들'에서 확인:
- 설교 제목
- 게시일: 2026년 11월 24일
- 조회 수: 79,463 (조회 수는 변동 가능한 값)
- 본문 읽기 시간: 24:23
- 여러 소제목으로 나뉜 설교 본문
- 성경 구절 인용 및 권·장·절 표기
- 페이지 하단 오디오 플레이어와 재생 속도 조절 UI
- 플레이어 영역에 'AI로 생성된 음성입니다. 일부 차이가 있을 수 있습니다.'라는 안내
- 페이지 하단 저작권 고지: Copyright © World Mission Society Church of God. 모든 권리 보유.

따라서 설교 상세 자료 모델은 최소한 제목, URL, 게시일, 본문 읽기 시간, 본문 섹션, 성경 인용, 미디어/플레이어 존재 여부, 조회 수(선택적·시점 기록), 저작권 출처를 표현할 수 있어야 한다. 설교자 이름은 이번 표본에서 확인하지 못했으므로 필드 존재를 가정하지 않는다.

## 3. 관련 공식 영상 서비스

WATV 공식 가이드 페이지는 영상 설교 서비스로 온라인 예배(https://worship.watv.org)와 미디어 캐스트(https://watvmedia.org)를 안내한다. 가이드에는 서비스 이용 대상이 '전체'로 표시되어 있다.

이 사실은 공개 접근 대상이라는 안내일 뿐, 영상·음성 파일을 내려받거나 복제·재배포할 권한을 부여한다는 뜻은 아니다. 본 프로젝트에서는 우선 공식 서비스의 제목/설명/길이 등 공개 메타데이터와 공식 원본 링크를 별도 출처로 조사한다.

## 4. 저작권·이용 조건 확인 결과

확인됨:
- 표본 설교 상세 페이지에 '모든 권리 보유' 저작권 고지가 표시된다.
- 공개 열람 가능성과 복제·저장·재배포 허락은 별개로 취급해야 한다.
- WATV 개인정보 처리방침 페이지는 확인되었으나, 개인정보 처리방침은 설교 콘텐츠의 복제 허락을 대체하지 않는다.

확인되지 않음:
- 설교 본문을 대량으로 수집해 외부 DB에 영구 저장할 수 있는지
- 전체 본문을 개인용 또는 공개 서비스에서 검색 인덱싱/인용할 수 있는지
- 오디오/영상 파일의 다운로드·전사·보관·재배포 허용 여부
- 별도 콘텐츠 이용 허락 또는 API 정책의 존재
- robots.txt의 실제 내용과 수집 허용 경로
- 사이트 이용약관에서 자동화 접근을 다루는 구체 조항

robots.txt URL 열람은 조사 도구에서 실패했고, 별도 실행 환경에서도 외부 DNS 연결이 되지 않아 실제 파일 내용을 검증하지 못했다. 따라서 robots.txt 허용/금지를 추정하지 않는다.

## 5. 임시 수집 정책 (권한 확인 전)

허가가 확인되기 전까지:
1. 공개 페이지 URL, 제목, 게시일 등 최소한의 사실 메타데이터를 우선 설계한다.
2. 공식 페이지로 연결되는 링크를 보존한다.
3. 전체 설교 본문·영상·음성 원본을 대량 저장하거나 재배포하는 기능은 구현하지 않는다.
4. 본문 색인·임베딩·대량 인용도 권리와 사이트 정책을 확인한 후 활성화한다.
5. 원문을 저장하지 않더라도 이용자가 공식 페이지에서 직접 확인할 수 있게 출처 링크를 우선 제공한다.
6. 사이트의 접근 제한, 로그인, CAPTCHA, 차단, 속도 제한을 우회하지 않는다.
7. 운영자에게 서면 허락을 요청할 수 있도록 사용 목적, 비상업성, 저장 범위, 보안, 삭제 요청 대응 방안을 정리한다.

이 임시 정책은 프로젝트를 중단시키려는 것이 아니라, 나중에 콘텐츠 권리 문제로 수집 데이터와 서비스를 전부 폐기하는 위험을 줄이기 위한 보수적 출발점이다.

## 6. 기술 설계에 미치는 영향

- 수집기는 우선 링크/메타데이터 모드로 설계한다.
- 원문 전문 저장은 권한 확인 뒤 켜는 별도 기능 플래그로 분리한다.
- 데이터 레코드에 source_url, fetched_at, rights_status, content_storage_allowed, robots_policy_checked_at 필드를 둔다.
- 권한 상태는 unknown / metadata_only / excerpt_allowed / full_text_allowed처럼 구분한다.
- AI 답변은 허용된 자료만 검색하고, 원문 전문을 보관하지 않는 상태에서는 공식 원문 링크와 허용된 범위의 인용만 제공한다.

## 7. 참고 출처

- 설교 목록: https://watv.org/ko/category/bible-word-ko/sermon-ko/
- 표본 설교 상세: https://watv.org/ko/bible_word/gods-called-ones/
- 공식 온라인 예배 안내: https://guide.watv.org/service/detail/16
- 공식 미디어 캐스트 안내: https://guide.watv.org/service/detail/12
- 개인정보 처리방침(콘텐츠 이용 허락과 별개): https://guide.watv.org/pledge/agreePrivacy.jsp?LANG=KOR


## 8. 공식 출처 범위 확장 조사 (2026-11-29)

WATV 홈페이지 및 공식 서비스 디렉터리를 추가 확인했다.
- WATV 메인: https://watv.org/ko/
- 전체 서비스: https://watv.org/ko/service/
- 공식 서비스 디렉터리: https://guide.watv.org/service/index.wmc
- WATV 가이드는 미디어 캐스트(https://watvmedia.org)를 공식 유튜브 채널·설교·소식 영상 콘텐츠 서비스로 소개하고, 온라인 예배(https://worship.watv.org)도 영상 설교 서비스로 안내한다.
- 서비스 목록에는 말씀과 진리(https://bible.watv.org), 어머니 하나님, 그리스도 안상홍님, 하나님의 교회 지식사전, 오디오 설교 등 신앙/성경 콘텐츠 서비스가 확인된다.
- 전체 서비스 페이지에는 하나님의교회 세계복음선교협회, 하나님의 교회 미디어, 어머니 하나님, 그리스도 안상홍님, Church of God TUBE 등 공식 YouTube 채널 항목이 안내된다.

### 출처 진위 판별 원칙
1. WATV 공식 도메인 또는 공식 서비스 디렉터리/가이드에서 직접 연결된 사이트를 우선 등록한다.
2. YouTube 채널은 WATV 공식 서비스 페이지에 등재되거나 WATV 사이트에서 공식 채널로 연결되는 경우에만 자동 수집 대상으로 승인한다.
3. '하나님의 교회'라는 명칭만으로 소속을 판정하지 않는다. WMSCOG 공식 출처임을 확인할 수 없는 사이트·채널·영상은 제외하거나 수동 검토한다.
4. 공식 연결 근거(URL, 확인일, 링크가 표시된 페이지, 설명)를 출처 레코드에 보존한다.

### 수집·보관 정책의 구분
사용자 요구에 따라 로그인 없이 공개된 WATV 및 공식 연결 출처의 자료는 폭넓은 수집 후보로 본다. 단, 각 자료는 다음을 별도로 판정한다: 공개 열람 가능 여부, 자동 접근 허용 여부, 메타데이터 저장, 본문/자막/전사 저장, 미디어 원본 저장, 검색 색인/임베딩, 인용, 외부 재배포. 공개 접근 또는 유튜브 광고 수익화 여부만으로 이 모든 권한이 자동으로 허용된다고 단정하지 않는다. 로그인·CAPTCHA·차단·속도 제한 등 접근 통제는 우회하지 않는다.

### 이번 추가 조사에서 확인한 공식 출처
- https://watv.org/ko/
- https://watv.org/ko/service/
- https://guide.watv.org/service/index.wmc
- https://guide.watv.org/service/detail/12
- https://guide.watv.org/service/detail/16
- https://watvmedia.watv.org/
- https://bible.watv.org/
- 공식 서비스 목록의 YouTube 채널 항목

주의: 위 목록은 확인된 시작점이며, 아직 전체 연결 사이트/채널을 모두 수집한 완전한 인벤토리는 아니다.


## 5. 2026-11-29 공식 서비스 디렉터리 재확인 및 레지스트리 구조화

### 새로 확인한 공식 안내
- WATV 전체 서비스 페이지는 신앙생활 항목에 미디어 캐스트와 온라인 예배, 진리 항목에 말씀과 진리 및 오디오 설교를 나열한다.
- WATV 가이드 서비스 상세 페이지는 미디어 캐스트(서비스 상세 12), 온라인 예배(상세 16), 말씀과 진리(상세 47)의 공식 웹사이트 주소와 서비스 설명을 제공한다.
- WATV 서비스 페이지는 YouTube 공식 채널 영역을 제공하며 채널 이름 목록을 노출한다. 다만 이번 확인에서는 개별 채널 URL/ID를 안정적으로 추출·대조하지 못했으므로 채널 이름만으로 출처 등록이나 수집을 허용하지 않는다.
- WATV 가이드 알림은 온라인 예배와 미디어 캐스트의 연동 관계를 설명한다. 회원 전용 기능/로그인이 필요한 영역은 공개 자료로 간주하지 않는다.

### 기계 판독 가능한 레지스트리
`docs/sources/registry.json`과 `schema.json`을 추가했다. 초기 7개 출처는 공식 연결 근거 URL과 콘텐츠 유형을 기록하되, 모두 권리 상태 unknown 및 자동화 차단 상태로 시작한다. 공식 출처 확인과 콘텐츠 이용 허락은 별개다.

### 미확인/보류
- 각 도메인의 robots.txt 및 이용약관의 자동화 접근 조항
- 메타데이터 수집, 본문 저장, 색인, 인용, 미디어 복제 및 재배포 권한
- YouTube 공식 채널 각각의 실제 channel ID/URL 및 WATV 페이지 링크의 직접 연결 검증
- WATV 전체 서비스 디렉터리의 모든 외부 도메인에 대한 설교 관련성/공개 접근/권리 상태

### 출처
- https://watv.org/ko/service/
- https://guide.watv.org/service/index.wmc
- https://guide.watv.org/service/detail/12
- https://guide.watv.org/service/detail/16
- https://guide.watv.org/service/detail/47
- https://guide.watv.org/notice/4
- https://guide.watv.org/notice.wmc


### 2026-11-29 공식 YouTube 링크 목적지 확인
WATV 전체 서비스 페이지의 'YouTube 공식 채널' 항목을 열어 14개 고유 URL 핸들을 확인했다. '꿈나무 놀이터'와 '학생 TV'는 같은 링크로 연결되어 하나의 채널 레코드로 합쳤다. 확인된 핸들:
- ASEZ WAO 직장인청년봉사단: https://www.youtube.com/@ASEZWAO
- ASEZ 대학생 봉사단: https://www.youtube.com/@ASEZ
- Church of God TUBE: https://www.youtube.com/@wmscog_tube
- 고앤컴: https://www.youtube.com/@wmscog_go_come
- 교회소개영상: https://www.youtube.com/@WorldMissionSocietyChurchofGod
- 그리스도 안상홍님: https://www.youtube.com/@Ahnsahnghong_official
- 꿈나무 놀이터 / 학생 TV: https://www.youtube.com/@wmscog_student
- 사막에 뜨는 별: https://www.youtube.com/@wmscog_star
- 새노래: https://www.youtube.com/@wmscog_newsong
- 새노래 스트리밍: https://www.youtube.com/@wmscog_streaming
- 어머니 하나님: https://www.youtube.com/@JerusalemMother
- 전시회 ON: https://www.youtube.com/@wmscog_exhibition
- 하나님의 교회 미디어: https://www.youtube.com/@wmscog_media
- 하나님의교회 세계복음선교협회: https://www.youtube.com/@WMSCOG

일부 YouTube 페이지는 크기 제한 또는 요청 제한으로 본문을 열지 못했으나 WATV 페이지에 표시된 링크의 목적지 URL은 확인했다. 따라서 공식 연결 증거는 WATV 링크 자체로 보존하고, immutable channel ID 및 채널 내 설교 콘텐츠 분류는 미확인으로 남겼다. 자동 수집은 여전히 차단 상태다.


## 6. robots.txt 확인 시도 (2026-11-29)

- 확인 시도: `https://watv.org/robots.txt`, `https://guide.watv.org/robots.txt`, `https://worship.watv.org/robots.txt`, `https://watvmedia.org/robots.txt`, `https://bible.watv.org/robots.txt`.
- 결과: 사용한 웹 확인 경로에서 해당 5개 URL을 열 수 없었다. 이는 파일이 없거나 크롤링을 허용/금지한다는 증거가 아니다. 각 출처 상태는 unknown으로 유지한다.
- YouTube 공통 robots.txt는 열람 가능했다. `/api/`, `/feeds/videos.xml`, `/file_download`, `/get_video`, `/get_video_info`, `/youtubei/` 등을 Disallow로 명시한다. 특정 채널/영상 페이지의 허용 여부는 별도 경로와 약관 검토 없이 단정하지 않는다.
- 결론: robots.txt 검토는 일부 진행됐으나 완료되지 않았다. 모든 자동화 게이트는 차단 상태를 유지한다.


## 9. 이용약관·API·자동 접근 조건 재조사 (2026-11-29)

### WATV 계열
- 확인 문서: https://guide.watv.org/pledge/agreePrivacy.jsp. 표시된 적용일 2016-07-01. 회원관리, 서비스 개선, 통계, 가입 정보, IP·쿠키·이용/방문 기록, 안전조치 등을 설명한다.
- 개인정보 처리방침은 콘텐츠 이용약관/라이선스가 아니므로 전문 저장, 색인, 인용, 미디어 복제·전사·보관, 재배포, 자동화 접근 허용 근거로 사용하지 않는다.
- watv.org, guide.watv.org, worship.watv.org, watvmedia.org, bible.watv.org의 robots.txt 재시도는 도구에서 접근 불가. 모두 unknown.
- WATV 공개 API 문서를 확인하지 못했으나 API 부재를 단정하지 않고 unknown.

### YouTube 공식 채널
- 이용약관: https://www.youtube.com/t/terms. 비로그인 일부 탐색/검색과 임베드 시청 기능이 있어도 자동 수집 허가를 뜻하지 않는다. 일반 자동화 접근을 제한하며 공개 검색엔진의 robots.txt 준수 또는 YouTube 사전 서면 허가를 예외로 둔다. 명시적 허가 없이 콘텐츠 다운로드·복제·배포를 제한한다.
- 공식 API: https://developers.google.com/youtube/v3. API 프로젝트/자격증명 및 할당량이 적용된다.
- 개발자 정책: https://developers.google.com/youtube/terms/developer-policies. 스크래핑/스크랩 데이터 취득 및 미문서화 API 사용 금지. 시청각 콘텐츠 다운로드·가져오기·백업·캐시·저장은 사전 서면 승인 없이 금지.
- API 접근은 WATV/권리자의 저작권 허락을 대신하지 않는다. API 데이터 저장·갱신·삭제 정책은 실제 사용 시나리오별로 재검토한다.

### 판정표
| 출처군 | robots | 약관 | 공개 API | 권리 | 자동화 |
|---|---|---|---|---|---|
| WATV 메인/설교/서비스 | unknown | unknown | unknown | unknown | 차단 |
| WATV 가이드 | unknown | unknown | unknown | unknown | 차단 |
| 온라인 예배 | unknown | unknown | unknown | unknown | 차단 |
| 미디어 캐스트 | unknown | unknown | unknown | unknown | 차단 |
| 말씀과 진리 | unknown | unknown | unknown | unknown | 차단 |
| WATV 공식 YouTube 14채널 | mixed | YouTube 약관 검토 | YouTube Data API v3 문서 확인 | unknown | 차단 |

robots, API 문서, 공식 채널 링크는 기술 접근/플랫폼 정책/출처 소속의 근거일 뿐 콘텐츠 저작권 허락을 자동 부여하지 않는다.
