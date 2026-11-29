# 운영 절차 안내

- [설교 메타데이터 수동 등록·검수 절차](MANUAL_METADATA.md): WATV 공식 페이지를 사람이 확인해 최소 메타데이터를 기록하고 검수하는 방법.
- [모바일 브라우저 및 접근성 QA](MOBILE_QA.md): Playwright/axe 자동 검사 실행 방법과 자동·수동 QA 범위.
- [실제 Android/iOS 기기 QA 시나리오](DEVICE_QA.md): Android Chrome/TalkBack 및 iOS Safari/VoiceOver 테스트 절차와 실행 기록 양식.
- [QA 결과 관리](../qa/README.md): 실기기 테스트 기록 템플릿, NOT RUN/BLOCKED/PASS/FAIL 상태 규칙, 결과 상태판.
- [기기 QA 상태판](../qa/device-test-results/STATUS.md): 플랫폼·시나리오별 최신 실기기 QA 상태.
- [공개 배포 전 점검표](PUBLIC_RELEASE_CHECKLIST.md): 공개 파일·권리·개인정보·보안·접근성·배포 승인 확인 항목.

운영 절차는 실제 기능이 구현된 뒤 재현 가능한 단계로 작성한다. 실행하지 않은 절차를 완료된 것처럼 기록하지 않는다.

## 계획된 절차
- source-onboarding.md: 새 공식 출처 검증 및 등록
- metadata-crawl.md: 메타데이터 수집 실행·검증·재시도
- release.md: 테스트·배포·롤백
- backup-restore.md: 백업과 복구

각 절차에는 사전 조건, 실행 명령/화면, 정상 결과, 실패 대응, 로그 위치, 롤백 방법을 포함한다.

- [메타데이터 수집기 운영 절차](METADATA_COLLECTOR.md)
