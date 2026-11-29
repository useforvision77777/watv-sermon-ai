# 공식 출처별 이용약관·robots·API·자동 접근 정책 조사

- 조사일: 2026-11-29
- 범위: WATV/WMSCOG 공식 사이트 및 WATV가 연결한 공식 YouTube 채널
- 원칙: 기술 접근 정책과 콘텐츠 권리를 분리한다. 확인할 수 없는 항목은 unknown이며, 도구 접근 실패를 파일 부재나 허용/금지로 해석하지 않는다.

## 1. 핵심 결과

| 출처군 | 이용약관 | robots.txt | 공개 API | 콘텐츠 권리 | 자동화 |
|---|---|---|---|---|---|
| WATV 메인/설교/서비스 | unknown | unknown | unknown | unknown | 차단 |
| WATV 가이드 | unknown | unknown | unknown | unknown | 차단 |
| 온라인 예배 | unknown | unknown | unknown | unknown | 차단 |
| 미디어 캐스트 | unknown | unknown | unknown | unknown | 차단 |
| 말씀과 진리 | unknown | unknown | unknown | unknown | 차단 |
| WATV 공식 YouTube 14채널 | YouTube 공통 약관 검토 | mixed | YouTube Data API v3 문서 확인 | WATV/권리자 허락 unknown | 차단 |

## 2. WATV 개인정보 처리방침과 이용약관 구분

확인 문서: https://guide.watv.org/pledge/agreePrivacy.jsp

문서 표시 적용일은 2016-07-01이다. 회원관리, 서비스 개선/신규 서비스, 통계 분석, 회원가입 정보, IP·쿠키·서비스 이용/방문 기록, 개인정보 안전조치 등을 설명한다. 문의처는 privacy@watv.org로 표시된다.

이 문서는 개인정보 처리방침이지 콘텐츠 이용약관/라이선스가 아니다. 설교 전문 저장, 색인/임베딩, 인용, 오디오·영상 다운로드/전사/보관, 재배포, 자동화 접근을 허용하는 근거로 사용하지 않는다. WATV 약관과 콘텐츠 권리는 unknown 유지.

## 3. WATV robots.txt와 공개 API

다음 robots URL은 조사 도구에서 접근할 수 없었다: https://watv.org/robots.txt, https://guide.watv.org/robots.txt, https://worship.watv.org/robots.txt, https://watvmedia.org/robots.txt, https://bible.watv.org/robots.txt.

이는 파일 부재나 허용/금지의 증거가 아니다. 모두 unknown. WATV 공개 API 문서도 이번 조사에서 확인하지 못했지만 API가 없다고 단정하지 않는다. 미문서화 엔드포인트를 추측하거나 역공학하지 않는다.

## 4. YouTube 이용약관과 자동화

공식 약관: https://www.youtube.com/t/terms
- 일부 탐색/검색은 비로그인 상태에서도 가능하나, 공개 열람은 자동 수집 허가와 다르다.
- 개인적·비상업적 시청과 임베드 플레이어 이용을 설명한다.
- 명시적 허가 또는 사전 서면 허가 없이 다운로드·복제·배포 등을 제한한다.
- 일반 자동화 접근(robots, bots, scrapers)을 금지하며, 공개 검색엔진의 robots.txt 준수 또는 YouTube 사전 서면 허가를 예외로 명시한다.

YouTube robots.txt에서 이전 조사상 일부 경로(/api/, /feeds/videos.xml, /file_download, /get_video*, /youtubei/ 등) Disallow 확인. 특정 경로의 규칙을 다른 경로에 확대하거나 반대로 다른 경로를 허용으로 추정하지 않는다.

## 5. YouTube Data API

공식 문서: https://developers.google.com/youtube/v3
API 약관: https://developers.google.com/youtube/terms/api-services-terms-of-service
개발자 정책: https://developers.google.com/youtube/terms/developer-policies

- YouTube Data API v3는 문서화된 공식 API이며 API 프로젝트/자격증명과 할당량이 적용된다.
- 개발자 정책은 스크래핑 및 스크랩된 데이터 획득, 미문서화 API 사용을 금지한다.
- 시청각 콘텐츠 다운로드·가져오기·백업·캐시·복사본 저장은 YouTube 사전 서면 승인 없이 금지된다.
- API 접근은 WATV 채널 소유자/콘텐츠 권리자의 저작권 허락을 대체하지 않는다.
- API 데이터의 저장·갱신·삭제에는 별도 정책이 적용되므로 구현 전에 실제 사용 시나리오별로 검토한다.

## 6. 기술 접근과 콘텐츠 권리의 독립 판정

다음 항목은 별도로 판정한다: 공개 접근, robots 경로, 이용약관의 자동화 조항, 공식 API와 해당 사용 사례, 메타데이터 저장, 전문/자막/전사 저장, 색인/임베딩, 인용, 미디어 복제/보관, 외부 재배포. 한 축의 허용은 다른 축의 허용을 뜻하지 않는다.

## 7. 현재 운영 결정

- 모든 21개 출처의 rights 세부 권한은 unknown 유지.
- 모든 21개 출처의 automation_gate는 blocked_pending_policy_review 유지.
- WATV robots/API/약관은 unknown 유지.
- YouTube는 약관 검토 및 공식 API 문서 확인으로 기록하되, 스크래핑은 하지 않는다. API 사용도 해당 사용 사례의 정책 검토/승인 전에는 시작하지 않는다.
- 로그인, CAPTCHA, 차단, 속도 제한, 접근 제어를 우회하지 않는다.
- WATV 운영자에게 프로젝트 목적, 비상업성, 저장·색인·인용·전사·보존기간·삭제 대응 및 공식 API 제공 여부를 명시해 서면 문의한다.

## 8. 출처

- WATV 개인정보 처리방침: https://guide.watv.org/pledge/agreePrivacy.jsp
- WATV 온라인 예배 안내: https://guide.watv.org/service/detail/16
- WATV 미디어 캐스트 안내: https://guide.watv.org/service/detail/12
- WATV 공식 서비스 디렉터리: https://watv.org/ko/service/
- YouTube 이용약관: https://www.youtube.com/t/terms
- YouTube API Services Terms: https://developers.google.com/youtube/terms/api-services-terms-of-service
- YouTube Developer Policies: https://developers.google.com/youtube/terms/developer-policies
- YouTube Data API v3: https://developers.google.com/youtube/v3
