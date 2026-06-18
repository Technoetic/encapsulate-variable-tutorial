export const DIRECT_TARGET = "direct";
export const GATE_TARGET = "gate";

export function clampAccessCount(value) {
  const numeric = Number.parseInt(value, 10);
  if (Number.isNaN(numeric)) {
    return 1;
  }
  return Math.min(6, Math.max(1, numeric));
}

export function calculateRisk({ accessCount, gateActive, copyProtected, ruleCount }) {
  const directPressure = clampAccessCount(accessCount) * 14;
  const gateRelief = gateActive ? 28 : 0;
  const copyRelief = copyProtected ? 20 : 0;
  const ruleRelief = Math.min(24, Math.max(0, ruleCount) * 6);
  return Math.min(100, Math.max(4, directPressure + 18 - gateRelief - copyRelief - ruleRelief));
}

export function calculateClarity({ gateActive, copyProtected, ruleCount, missionScore }) {
  const base = 18;
  const gateBoost = gateActive ? 28 : 0;
  const copyBoost = copyProtected ? 18 : 0;
  const ruleBoost = Math.min(24, Math.max(0, ruleCount) * 6);
  const missionBoost = Math.min(12, Math.max(0, missionScore) * 3);
  return Math.min(100, base + gateBoost + copyBoost + ruleBoost + missionBoost);
}

export function classifyMissionChoice(prompt, choice) {
  return {
    correct: prompt.target === choice,
    expected: prompt.target,
    received: choice,
  };
}

export function buildSignalLines(accessCount, gateActive) {
  const count = clampAccessCount(accessCount);
  const visibleCount = Math.min(4, count);
  const crowded = count > visibleCount;
  const routes = ["top-left", "top-right", "bottom-left", "bottom-right"];

  return Array.from({ length: visibleCount }, (_, index) => ({
    id: `line-${index}`,
    route: routes[index],
    tension: gateActive ? "soft" : crowded ? "busy" : index % 2 === 0 ? "sharp" : "busy",
  }));
}

export function getCompletionPercent(completedStages, totalStages) {
  if (totalStages <= 0) {
    return 0;
  }
  return Math.round((completedStages.size / totalStages) * 100);
}
