# Step 12 - Lighthouse CI 웹 성능 감사 환경 설치 결과

@MX:NOTE Step 012 수행 기록.

## 수행
- Vite + Vanilla JS 프로젝트 매니페스트와 검증 스크립트 구성.
- Playwright는 디스크 부족으로 브라우저 다운로드 대신 시스템 Chrome 실행 파일을 사용하도록 설정.
- axe, c8, Vitest, jscpd, semgrep, knip, tokei, LHCI, stylelint, Biome, madge 검증 경로 확보.

## 증거
- npm run build 통과, dist JS 22.71 kB / gzip 8.85 kB
- npm run lint 통과, Biome+stylelint

## Self-Calibration
- 목표 달성: Y
- 다음 Step 자동 진행: 완료
