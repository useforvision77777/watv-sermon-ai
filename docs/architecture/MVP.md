# 메타데이터 중심 모바일 MVP 설계

- 상태: 구현 기준 초안
- 작성일: 2026-11-29
- 범위: WATV 공식 설교 상세 페이지의 최소 메타데이터를 수동 검증해 기록하고, 정적 웹에서 검색·원문 링크를 제공
- 제외: 자동 크롤링, 전문 저장/색인/임베딩, 인용문 저장, 음성 전사, 미디어 복제, AI 답변 생성

## 1. 제품 범위

첫 MVP는 제목 검색, 게시일·재생 시간 표시, WATV 원문 페이지 이동, 출처 확인일과 데이터 갱신일 표시, 검색 결과가 없을 때 빈 상태 표시를 제공한다.

검색 대상은 프로젝트가 직접 관리하는 메타데이터 JSON뿐이다. WATV 페이지를 브라우저에서 자동 호출하거나, 본문 텍스트를 읽어 오거나, 외부 페이지를 프록시하지 않는다.

## 2. 권리·접근 정책 경계

- 공식 출처 확인은 콘텐츠 재사용 허락이 아니다.
- robots.txt 및 자동화 접근 정책이 unknown인 WATV 도메인에 자동 요청을 보내지 않는다.
- 초기 시드 레코드는 공개 페이지를 사람이 확인해 제목·URL·게시일·재생 시간만 기록한 예시다. 전문·요약·인용문·성경 구절 목록은 복사하지 않는다.
- 공개 메타데이터의 장기 저장 허용 여부도 법률적으로 확정된 것으로 간주하지 않는다. 이 저장소의 시드 데이터는 최소한의 링크 디렉터리/작업용 인덱스이며, 대량화·자동화 전에 정책 검토가 필요하다.
- 메타데이터 검색과 콘텐츠 전문 검색은 별도 기능이다. full_text_storage, full_text_indexing, quotation, transcription, media_copy는 비활성이다.
- 사용자가 원문 링크를 누르면 WATV 공식 사이트로 직접 이동한다.

## 3. 정적 아키텍처

    수동으로 검증한 metadata JSON
              |
              v
    정적 HTML + CSS + JavaScript
              |
              +--> 제목/날짜 메타데이터 필터
              |
              +--> 공식 WATV 원문 링크

- 프론트엔드: 의존성 없는 HTML/CSS/바닐라 JavaScript
- 데이터: UTF-8 JSON 파일
- 검색: 브라우저 메모리에서 제목 문자열 일치 검색
- 서버/API/DB: MVP에서는 불필요
- 배포 후보: GitHub Pages 우선 검토. 공개 저장소의 정적 파일 호스팅이며 별도 서버가 필요 없다. 게시 전 저장소 공개성, Pages 설정, GitHub 이용 조건을 확인한다.
- 향후 정적 호스팅 요구가 달라지면 Cloudflare Pages 등으로 이전 가능. MVP에서 Functions/DB는 사용하지 않는다.

## 4. 데이터 모델

각 설교 레코드는 docs/data/sermon-metadata.schema.json을 따른다.

필수 필드:
- 안정적인 내부 sermon_id
- 정확한 title
- canonical_url
- published_at (확인된 경우)
- duration_seconds (확인된 경우)
- source_id (출처 레지스트리 참조)
- source_verified_at, recorded_at, updated_at
- acquisition_method (초기에는 manual_review)
- rights (각 이용 목적을 독립 상태로 기록)

본문, 인용, 자막, 음성/영상 파일은 스키마에 저장하지 않는다.

## 5. 검색·정렬 규칙

- 검색 대상: 제목만.
- 정렬: 게시일 내림차순, 날짜가 없으면 마지막.
- 검색어가 비어 있으면 최신순 전체 목록을 표시한다.
- 검색 결과에는 제목, 게시일, 재생 시간, 원문 링크를 표시한다.
- 설교 본문이나 주제 태그를 검색하는 것처럼 표시하지 않는다.

## 6. 보안·개인정보

- 검색어는 브라우저 안에서만 처리하고 서버로 전송하지 않는다.
- 분석/광고/추적 스크립트를 추가하지 않는다.
- 사용자 계정, 로그인, 개인 데이터 입력을 받지 않는다.
- 외부 링크는 새 탭에서 열고 noopener noreferrer를 사용한다.
- WATV 페이지의 콘텐츠를 iframe으로 임베드하지 않는다.

## 7. 모바일 사용성 및 테스트

- 작은 화면에서 입력창과 지우기 컨트롤이 줄어들지 않도록 flex 레이아웃과 min-width를 적용한다.
- 키보드 사용자를 위한 본문 바로가기 링크, 명확한 포커스 표시, 검색 지우기 버튼을 제공한다.
- 결과 건수와 검색 상태를 보조기술에 알리고, 빈 결과와 로드 오류를 구분한다.
- 결과 메타데이터는 정의 목록으로 마크업한다.
- Node.js 내장 test로 데이터 검증기의 정상/오류 사례를 회귀 테스트한다.

## 8. 완료 조건

- 휴대전화 폭에서 가로 스크롤 없이 읽을 수 있다.
- 키보드로 검색 필드에 접근 가능하다.
- 제목 검색이 대소문자/앞뒤 공백에 안전하다.
- JSON 파일이 파싱되고 각 레코드에 필수 필드가 있다.
- 모든 검색 결과가 올바른 공식 원문 URL로 연결된다.
- 본문 전문·인용·미디어 데이터가 JSON과 UI에 포함되지 않는다.
- 자동 요청, 크롤러, 전사, 외부 API 호출이 없다.

## 9. 다음 단계

1. 이 MVP를 실제 모바일 브라우저에서 확인한다.
2. 수동 등록 레코드 추가 절차와 검수 체크리스트를 만든다.
3. 출처 정책이 바뀌었는지 재확인한 뒤에만 자동 메타데이터 수집 가능성을 별도 평가한다.
4. 전문 검색·RAG는 관련 저장/색인/인용 권한이 확인되기 전에는 구현하지 않는다.

## 참고한 플랫폼 문서 (2026-11-29 확인)

- GitHub Pages 개요: https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages
- GitHub Pages 사용 제한: https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits
- Cloudflare Pages 개요: https://developers.cloudflare.com/pages/
- Cloudflare Pages 제한: https://developers.cloudflare.com/pages/platform/limits/

GitHub Pages는 GitHub Free의 공개 저장소에서 사용할 수 있는 정적 사이트 호스팅이다. 공식 문서상 게시 사이트 최대 1GB, 월 100GB soft bandwidth limit, 시간당 10회 soft build limit 등 제한이 있다. Cloudflare Pages 무료 플랜은 월 500회 빌드, 사이트당 20,000개 파일, 파일당 25MiB 등의 제한이 문서화되어 있다. 현재 MVP는 정적 파일 몇 개이므로 더 복잡한 서버/DB를 추가할 근거가 없다. 무료 플랜의 조건은 변경될 수 있다.
