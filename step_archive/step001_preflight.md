# Step 001 - Preflight

@MX:NOTE Step 001은 사용자 프롬프트에서 주제를 추출하고, 현재 작업 환경의 도구 준비 상태를 확인하는 단계다.

## 도구 상태

| 도구 | 상태 | 확인 결과 |
|:---|:---|:---|
| Node.js | OK | v22.20.0 |
| npm | OK | 10.9.3 |
| Playwright | OK | Version 1.59.0 |
| Biome | OK | @biomejs/biome 2.5.0 |
| Stylelint | OK | 17.13.0 |
| Vitest | OK | 4.1.9 |
| c8 | OK | 11.0.0 |
| jscpd | OK | cpd 5.0.9 |
| madge | OK | 8.0.0 |
| tokei | OK | 14.0.0 |
| semgrep | OK | 1.155.0 |
| Lighthouse CI | OK | 공식 패키지 `@lhci/cli`로 고정 예정 |
| @axe-core/playwright | OK | package install 대상으로 고정 예정 |

## progress.json 상태

- 상태: NEW
- 사유: `step_archive/progress.json`이 아직 존재하지 않는다.

## 경로 치환 맵

- `.claude/xxx.md` -> `step_archive/xxx.md`
- `step_archive/screenshots/` -> `step_archive/screenshots/`
- `step_archive/` -> `step_archive/`

## Step-Back

- 핵심 목적: 107단계 하네스가 같은 주제와 같은 검증 기준을 바라보게 하는 출발점을 만든다.
- 영향 Step: step016, step025, step030, step037, step107.
- 필수 확인 항목: 주제 고정, 필수 도구 확인, 진행 상태 초기화.

## Self-Calibration

- 목표 100% 달성: Y
- 불확실한 부분: 없음
- 다음 동작: step002를 읽고 수행한다.
