# Step 30 - 통합 설계 (레이아웃 + 전체) 결과

@MX:NOTE Step 030 수행 기록.

## 통합 설계
- 선택안: 좌측 단계 navigation, 중앙 visual stage, 우측/좌측 조작 패널을 결합한 studio layout.
- Class 구조: `AppShell`, `ProgressStore`, `StageNavigator`, `VisualLab`, `MissionBoard`.
- async lifecycle: `bootstrap()` -> `await store.init()` -> `await app.init()`.
- CSS 구조: `tokens.css`, `base.css`, `layout.css`, `components.css`.
- 설계 대안/선택: `step_archive/outputs/step030_설계대안.md`, `step_archive/outputs/step030_설계선택.md`.

## Self-Calibration
- 목표 달성: Y
- 다음 Step 자동 진행: 완료
