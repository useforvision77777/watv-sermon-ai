# 모바일 브라우저 및 접근성 QA

## 목적과 범위

이 절차는 정적 모바일 MVP의 반응형 레이아웃, 핵심 검색 흐름, 키보드 조작, 외부 원문 링크, 접근성 규칙을 Chromium 브라우저에서 회귀 검증한다.

자동화 브라우저는 실제 Android/iOS 기기 자체가 아니다. CI 결과를 통과해도 실기기, 모바일 Safari, TalkBack/VoiceOver 검증을 완료했다고 간주하지 않는다.

실제 기기에서 실행할 상세 단계와 결과 기록 양식은 [실제 Android/iOS 기기 QA 시나리오](DEVICE_QA.md)를 따른다. 공개 전에는 [공개 배포 전 점검표](PUBLIC_RELEASE_CHECKLIST.md)도 검토한다.

## 실행

Node.js 22 환경에서 저장소 루트에서 실행한다.

```sh
npm install --no-package-lock
npx playwright install chromium
npm run test:e2e
```

Playwright 설정은 로컬 정적 서버를 자동 실행한다. 기본 주소는 `http://127.0.0.1:4173`이다.

## 자동 검사 항목

- 320, 360, 390, 768 CSS px 뷰포트에서 문서 가로 넘침이 없는지
- 검색 입력, 제목 검색, 결과 수, 검색 초기화 및 포커스 복귀
- 첫 키보드 정지점의 본문 바로가기 링크
- WATV 원문 링크의 HTTPS, 공식 호스트, 새 탭 보안 속성
- axe-core의 WCAG 2.0/2.1 A·AA 및 best-practice 규칙
- 운영체제의 reduced-motion 설정 반영
- 메타데이터 요청 실패 시 오류 문구와 상태 알림

## 결과 해석 및 수동 확인

CI가 실패하면 Playwright 로그와 실패 시 trace를 확인하고 원인을 수정한 뒤 재실행한다. 접근성 검사는 자동 도구가 탐지할 수 있는 규칙에 한정되며, 콘텐츠의 이해 가능성·실제 스크린 리더 낭독 품질·터치 조작의 편의성 전체를 보증하지 않는다.

실제 Android Chrome, iOS Safari, TalkBack, VoiceOver 테스트가 실행되지 않았다면 상태를 반드시 '미검증'으로 기록한다. 자동화된 Chromium 결과를 실기기 검증 완료로 대체 표기하지 않는다.
