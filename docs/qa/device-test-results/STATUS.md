# 실제 기기 QA 상태판

마지막 갱신: 2026-11-29  
기준 문서: [DEVICE_QA.md](../../runbooks/DEVICE_QA.md)  
실행 기록 정책: [QA 결과 관리](../README.md)

## 현재 판정

**미완료 · 실기기 미검증**

| 테스트 대상 | 환경 확보 상태 | 시나리오 결과 | 비고 |
|---|---|---|---|
| Android 실기기 + Chrome | 현재 실행 환경에서 사용 불가 확인 | NOT RUN | Android 기기 연결 및 adb/Emulator 없음 |
| Android + TalkBack | 현재 실행 환경에서 사용 불가 확인 | NOT RUN | 실제 Android 접근성 탐색 미실행 |
| iPhone 실기기 + Safari | 현재 실행 환경에서 사용 불가 확인 | NOT RUN | iPhone 및 macOS/Xcode 도구 없음 |
| iOS + VoiceOver | 현재 실행 환경에서 사용 불가 확인 | NOT RUN | 실제 iOS 접근성 탐색 미실행 |
| Chromium 자동 QA | 기존 CI 결과 확인 가능 | 이전 실행 7개 통과 | 실기기 QA 대체 불가 |

## 시나리오별 최신 결과
아래 결과는 실기기 실행 결과가 아직 없으므로 전부 NOT RUN이다.

| ID | 대상 | 최신 결과 | 실행 기록 |
|---|---|---|---|
| DEV-01 | 첫 화면·콘텐츠 구조 | NOT RUN | 없음 |
| DEV-02 | 작은 화면·확대·회전 | NOT RUN | 없음 |
| DEV-03 | 검색·초기화·키보드 | NOT RUN | 없음 |
| DEV-04 | 공식 원문 링크 | NOT RUN | 없음 |
| DEV-05 | 네트워크·오류 상태 | NOT RUN | 없음 |
| AND-01 | TalkBack 탐색·낭독 | NOT RUN | 없음 |
| AND-02 | TalkBack 입력·키보드 | NOT RUN | 없음 |
| IOS-01 | VoiceOver 탐색 | NOT RUN | 없음 |
| IOS-02 | VoiceOver 입력·Safari 이동 | NOT RUN | 없음 |
| ACC-01 | 외부 키보드·포커스 | NOT RUN | 없음 |
| ACC-02 | 동작 줄이기·고대비·색상 필터 | NOT RUN | 없음 |

## 환경 점검 이력
- [2026-11-29 실행 컨테이너 환경 점검](2026-11-29-environment-check.md)

## 다음 실행 조건
1. Android 실기기와 iPhone 실기기를 각각 확보한다.
2. 각 기기에서 OS/브라우저/보조기술 버전을 직접 확인한다.
3. 동일한 대상 커밋의 app/을 로컬 테스트 서버 또는 승인된 비공개 미리보기로 제공한다.
4. 실행 기록 템플릿을 복사해 Android와 iOS 각각의 기록을 생성한다.
5. 실행이 끝난 뒤 이 상태판을 실제 관찰과 기록 링크로 갱신한다.

기기나 접근성 도구를 확보하지 못한 상태를 PASS로 처리하지 않는다. 테스트를 시작하지 않은 항목은 NOT RUN으로 유지한다. GitHub Pages 활성화나 공개 배포는 이 절차에 포함되지 않는다.
