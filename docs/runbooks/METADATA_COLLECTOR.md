# 메타데이터 수집기 운영 절차

## 목적과 범위
`scripts/collect-metadata.mjs`는 공식 설교 페이지에서 확인한 최소 메타데이터를 기존 JSON 데이터셋에 반영한다.

대상 필드:
- 설교 제목
- 게시일(명확히 표시된 경우만)
- 설교자(명확히 표시된 경우만)
- 분류(명확히 표시된 경우만)
- 공식 설교 상세 URL
- 목록/상세 출처 URL, 수집 시각, 검증 상태

설교 전문, 발췌, 자막, 전사, 음성·영상 파일, 다운로드 URL, 임베딩은 수집하거나 저장하지 않는다.

## 현재 실행 모드

### 1. 수동 검수 자료 가져오기(기본 권장)
공식 페이지를 사람이 직접 확인한 관찰값만 JSON 파일로 준비한 뒤 실행한다.

```json
{
  "source_id": "watv-sermon-list-ko",
  "source_url": "https://watv.org/ko/category/bible-word-ko/sermon-ko/",
  "records": [
    {
      "title": "페이지에 표시된 정확한 제목",
      "canonical_url": "https://watv.org/ko/bible_word/example/",
      "source_url": "https://watv.org/ko/bible_word/example/",
      "published_at": null,
      "preacher": null,
      "category": null,
      "verification_status": "verified"
    }
  ]
}
```

```bash
npm run collect:metadata -- --input /path/to/reviewed-observations.json --output /path/to/preview-sermons.json
```

- 확인되지 않은 값은 추측하지 말고 `null`로 둔다.
- `verification_status=needs_review` 항목은 운영 데이터에 추가하지 않고 검토 대기 수로만 보고한다.
- `canonical_url`과 `source_url`은 등록된 source_id의 HTTPS 호스트와 일치해야 한다.
- URL 중복은 기존 데이터셋과 대조해 제외한다.
- 권리 필드는 모두 `unknown`으로 생성한다.
- 먼저 별도 출력 파일로 결과를 검토한 뒤에만 데이터셋 교체를 고려한다.

### 2. 구조화 데이터 자동 접근(현재 차단)
다음 명령은 레지스트리의 정책 게이트가 명시적으로 모두 허용할 때만 단일 등록 페이지에 요청한다.

```bash
npm run collect:metadata -- --source watv-sermon-list-ko --output /tmp/sermons-preview.json
```

자동 요청 전제 조건:
- `automation_gate=allowed`
- `robots.status=allowed`
- `terms.status=reviewed`
- `rights.metadata_storage=allowed`

현재 WATV 출처는 이 조건을 충족하지 않으므로 명령은 `AUTOMATION_BLOCKED`로 종료하고 네트워크 요청을 보내지 않는다. 로그인·CAPTCHA·차단·속도 제한·리디렉션은 우회하지 않는다. 자동 접근이 차단된 상태에서 테스트를 위해 임시로 게이트를 바꾸지 않는다.

허용된 경우에도 한 번의 HTML 요청만 하고 JSON-LD의 VideoObject/Article/CreativeWork 메타데이터만 읽는다. 자동 추출 결과는 항상 `needs_review` 상태의 별도 관찰 JSON 파일로 출력되며, 수동 검수 후 `verified`로 바꿔 `--input` 모드로 가져와야 운영 데이터에 들어간다. 리디렉션은 따라가지 않고, 응답은 HTML 2MB 이하로 제한한다. 사이트 구조에 따라 구조화 데이터가 없으면 수집 건수는 0일 수 있다.

## 검증과 중복 처리
- 고유 ID는 공식 URL 해시를 포함해 결정적으로 생성한다.
- 동일한 canonical URL은 중복으로 건너뛴다.
- 미등록 source_id, 다른 호스트, HTTP URL, 잘못된 날짜/필드 형식은 거부한다.
- 게시일·설교자·분류가 확인되지 않으면 null로 남긴다.
- 모든 레코드에 source_url, collected_at, source_verified_at, verification_status를 기록한다.
- 데이터 검증은 `npm run test:metadata` 및 `node scripts/validate-metadata.mjs`로 수행한다.

## 현재 확인 결과 (2026-11-29)
공식 공개 페이지는 검색/브라우저 확인 경로에서 접근 가능했다.
- WATV 영상 설교: https://watv.org/ko/sermon
- 온라인 예배 설교 목록: https://worship.watv.org/sermon-list
- 미디어 캐스트 설교 목록: https://watvmedia.watv.org/ko/media/list

온라인 예배 목록에서 제목과 재생 시간이 표시되는 것을 확인했고, 미디어 캐스트 설교 목록에서 분류와 제목이 표시되는 것을 확인했다. 이번 검증은 공개 페이지 열람 관찰이며, 수집기 HTTP 요청/대량 수집을 실행한 결과가 아니다. 검색 결과에 나타난 항목 수는 전체 설교 수나 수집 완료 수로 간주하지 않는다. 개별 원문 URL, 게시일, 설교자 필드는 각 상세 페이지에서 별도로 확인해야 한다.

이번 표본 확인으로 `행위대로 갚으시는 하나님` 1건의 제목·게시일(2026-11-02)·공식 상세 URL을 확인해 `app/data/sermons.json`에 수동 검수 레코드로 추가했다. 설교자와 분류는 상세 페이지에서 확인되지 않아 null로 두었다. 자동화 게이트는 차단 상태로 유지한다.


## 표본 수동 검수 기록 (2026-11-29)
- 표본 관찰 JSON: `docs/sources/manual-observations/2026-11-29-sermon-sample.json`
- 공식 상세 페이지 6건을 열어 제목·게시일·설교 분류(페이지의 '설교' 분류)를 확인했다.
- 설교자 이름은 확인되지 않아 모두 null로 유지했다.
- 6건의 canonical URL은 기존 데이터셋과 대조했고 중복이 없어 추가했다.
- 개별 상세 URL을 각 레코드의 `source_url`로 저장하고, 관찰 JSON에는 목록 페이지를 발견 출처로 별도 기록했다.
- 이 기록은 공개 웹 페이지 열람 및 수동 검수이며, 수집기 자동 네트워크 접근은 수행하지 않았다.


## 목록 페이지 구조 수동 확인 (2026-11-29)
- 관찰 JSON: `docs/sources/manual-observations/2026-11-29-sermon-list-structure.json`
- 공식 목록 1페이지에서 페이지 번호 1~18 및 `다음 »` 링크를 확인했다. 공개 링크를 통해 `/page/2/`, `/page/3/`, `/page/18/`도 열렸다. 이는 UI에 표시된 페이지네이션 범위이며 전체 설교 수나 전체 레코드 수를 뜻하지 않는다.
- 목록 페이지에는 제목/요약이 개별 `/ko/bible_word/<slug>/` 상세 페이지 링크로 연결되는 구조가 확인됐다.
- 목록 본문에서 정렬 컨트롤은 확인되지 않았다. 상단의 `Search watv.org` 입력은 사이트 공통 검색 UI이며, 설교 목록 전용 검색임을 확인할 수 없어 목록 검색 기능으로 분류하지 않았다.
- 2·3페이지에서 연결되는 상세 페이지 8건을 열어 제목·게시일·'설교' breadcrumb·공식 상세 URL을 수동 확인했다. 설교자 이름은 확인되지 않아 null로 저장했다. 기존 8건과 URL 중복은 없었다.
- 자동 HTTP 수집기, 전체 페이지 자동 순회, 전문·미디어 접근은 수행하지 않았다.
