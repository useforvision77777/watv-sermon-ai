# QA 결과 관리

## 목적
실제 기기 QA 절차(DEVICE_QA.md)와 실행 증거를 분리해 관리한다. 문서 작성, CI 성공, 에뮬레이터/시뮬레이터 실행은 실기기 테스트 PASS의 근거가 아니다.

## 현재 상태
- Android Chrome/TalkBack 실기기: NOT RUN
- iOS Safari/VoiceOver 실기기: NOT RUN
- 이번 작업 컨테이너: Linux x86_64, Android/iOS 기기 도구 및 연결 장치 없음
- GitHub Actions: Chromium 브라우저 QA와 메타데이터 검증 워크플로만 존재
- Pages 활성화/배포: 하지 않음

상세 상태는 [기기 QA 상태판](device-test-results/STATUS.md), 이번 실행 환경 점검은 [환경 점검 기록](device-test-results/2026-11-29-environment-check.md)을 참조한다.

## 디렉터리 규칙
- templates/DEVICE_TEST_RECORD.md: 새 실행마다 복사하는 기록 템플릿
- device-test-results/STATUS.md: 플랫폼·시나리오별 최신 상태판
- device-test-results/YYYY-MM-DD-<platform>-<device>-<run-id>.md: 실제 테스트 실행 기록
- device-test-results/YYYY-MM-DD-environment-check.md: 테스트 환경 사용 가능 여부만 기록

파일명에는 개인 이름, 전화번호, 기기 일련번호, 계정 ID를 넣지 않는다.

## 상태 규칙
| 상태 | 의미 | 적용 기준 |
|---|---|---|
| PASS | 통과 | 해당 기기·브라우저·보조기술에서 기대 결과를 직접 확인하고 관찰을 기록 |
| FAIL | 실패 | 재현 가능한 결함과 단계/영향을 기록 |
| BLOCKED | 차단 | 테스트 실행을 시도했으나 권한·기기·환경 문제로 진행 불가 |
| NOT RUN | 미실행 | 테스트를 실행하지 않음 |

환경 미보유와 테스트 결과를 혼동하지 않는다. 기기가 준비되지 않은 경우 환경 점검 기록에 장애 사유를 적고 개별 시나리오는 NOT RUN으로 둔다. 실행 중 차단된 시나리오만 BLOCKED로 기록한다.

## 실행 및 결과 갱신 흐름
1. 실제 테스트에 사용할 커밋 SHA를 고정한다.
2. 템플릿을 복사해 실행 기록 파일을 만든다.
3. 실기기 모델, OS, 브라우저, TalkBack/VoiceOver 버전, 설정, 네트워크를 기기에서 확인해 기입한다.
4. DEVICE_QA.md의 시나리오 ID를 실행한다. 미실행은 NOT RUN, 환경 때문에 시작할 수 없으면 사유를 남긴다.
5. 실패는 재현 단계·심각도(P0~P3)·후속 GitHub Issue를 연결한다.
6. 기록 파일을 커밋한 뒤 STATUS.md의 최신 결과와 증빙 링크를 갱신한다.
7. 수정 후 재검증은 새 실행 기록으로 남기고 이전 결과를 덮어쓰지 않는다.
8. 공개 배포 판단은 PUBLIC_RELEASE_CHECKLIST.md의 별도 승인 절차를 따른다.

## 증빙 및 개인정보
- 증빙은 민감정보를 제거한 뒤 최소한으로 보관한다.
- 알림, 계정, 이메일, 위치, 개인 메시지가 보이는 캡처는 마스킹하거나 저장하지 않는다.
- 일련번호·IMEI·개인 전화번호·계정 토큰·Apple/Google 계정 정보는 저장하지 않는다.
- 원본 영상/로그를 공개 저장소에 무심코 커밋하지 않는다.
- 관찰한 사실과 추정/미확인 사항을 구분한다.

## 완료 기준
Android Chrome/TalkBack과 iOS Safari/VoiceOver의 필수 시나리오가 각각 실제 기기에서 PASS이고, P0/P1 미해결 결함이 0건이며, 남은 예외와 승인자가 기록되어야 실기기 QA 완료로 판단한다. CI 또는 시뮬레이터만 통과한 상태는 완료가 아니다.
