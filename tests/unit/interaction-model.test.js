import { describe, expect, it } from "vitest";
import {
  calculateClarity,
  calculateRisk,
  clampAccessCount,
  classifyMissionChoice,
  getCompletionPercent,
} from "../../src/utils/interaction-model.js";

describe("interaction model", () => {
  it("keeps access count inside the lab range", () => {
    expect(clampAccessCount("0")).toBe(1);
    expect(clampAccessCount("4")).toBe(4);
    expect(clampAccessCount("99")).toBe(6);
    expect(clampAccessCount("not a number")).toBe(1);
  });

  it("lowers risk when gate and copy protection are active", () => {
    const directRisk = calculateRisk({
      accessCount: 5,
      gateActive: false,
      copyProtected: false,
      ruleCount: 0,
    });
    const protectedRisk = calculateRisk({
      accessCount: 5,
      gateActive: true,
      copyProtected: true,
      ruleCount: 4,
    });

    expect(protectedRisk).toBeLessThan(directRisk);
  });

  it("raises clarity as safety practices are added", () => {
    const early = calculateClarity({
      gateActive: false,
      copyProtected: false,
      ruleCount: 0,
      missionScore: 0,
    });
    const mature = calculateClarity({
      gateActive: true,
      copyProtected: true,
      ruleCount: 4,
      missionScore: 4,
    });

    expect(mature).toBeGreaterThan(early);
  });

  it("classifies mission choices", () => {
    const prompt = { target: "gate" };
    expect(classifyMissionChoice(prompt, "gate").correct).toBe(true);
    expect(classifyMissionChoice(prompt, "direct").correct).toBe(false);
  });

  it("calculates stage completion percent", () => {
    expect(getCompletionPercent(new Set(["a", "b"]), 5)).toBe(40);
    expect(getCompletionPercent(new Set(), 0)).toBe(0);
  });
});
