import { describe, expect, it } from "vitest";
import { ProgressStore } from "../../src/components/progress-store.js";

class MemoryStorage {
  #items = new Map();

  getItem(key) {
    return this.#items.get(key) ?? null;
  }

  setItem(key, value) {
    this.#items.set(key, value);
  }
}

const initialState = {
  activeStage: "sense",
  completedStages: [],
  missionAnswers: {},
  lab: {
    accessCount: 4,
    gateActive: false,
    copyProtected: false,
    ruleIds: [],
  },
};

describe("ProgressStore", () => {
  it("updates active stage and emits state snapshots", async () => {
    const store = new ProgressStore(new MemoryStorage(), initialState);
    const changes = [];
    store.addEventListener("change", (event) => changes.push(event.detail.activeStage));

    await store.init();
    store.setActiveStage("gate");

    expect(changes).toContain("sense");
    expect(changes).toContain("gate");
    expect(store.getState().activeStage).toBe("gate");
  });

  it("persists completed stages and mission answers", async () => {
    const storage = new MemoryStorage();
    const store = new ProgressStore(storage, initialState);
    await store.init();

    store.completeStage("copy");
    store.answerMission("nickname", "direct");

    const restored = new ProgressStore(storage, initialState);
    await restored.init();
    const state = restored.getState();

    expect(state.completedStages.has("copy")).toBe(true);
    expect(state.missionAnswers.nickname).toBe("direct");
  });

  it("resets lab state", async () => {
    const store = new ProgressStore(new MemoryStorage(), initialState);
    await store.init();
    store.updateLab({ gateActive: true, ruleIds: ["read"] });
    store.reset();

    expect(store.getState().lab.gateActive).toBe(false);
    expect(store.getState().lab.ruleIds).toEqual([]);
  });
});
