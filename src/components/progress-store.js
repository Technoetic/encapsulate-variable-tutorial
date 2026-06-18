export class ProgressStore extends EventTarget {
  #storage;
  #state;

  constructor(storage, initialState) {
    super();
    this.#storage = storage;
    this.#state = { ...initialState };
  }

  async init() {
    try {
      const saved = this.#storage.getItem("encapsulate-variable-progress");
      if (saved) {
        this.#state = { ...this.#state, ...JSON.parse(saved) };
      }
    } catch {
      this.#state = { ...this.#state, notice: "저장된 진행 정보를 읽지 못해 새로 시작합니다." };
    }
    this.#emitChange();
  }

  getState() {
    return {
      ...this.#state,
      completedStages: new Set(this.#state.completedStages ?? []),
      missionAnswers: { ...(this.#state.missionAnswers ?? {}) },
    };
  }

  setActiveStage(stageId) {
    this.#state.activeStage = stageId;
    this.#persist();
  }

  updateLab(partialState) {
    this.#state.lab = { ...this.#state.lab, ...partialState };
    this.#persist();
  }

  completeStage(stageId) {
    const completed = new Set(this.#state.completedStages ?? []);
    completed.add(stageId);
    this.#state.completedStages = [...completed];
    this.#persist();
  }

  answerMission(promptId, answer) {
    this.#state.missionAnswers = {
      ...(this.#state.missionAnswers ?? {}),
      [promptId]: answer,
    };
    this.#persist();
  }

  reset() {
    this.#state = {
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
    this.#persist();
  }

  #persist() {
    try {
      this.#storage.setItem("encapsulate-variable-progress", JSON.stringify(this.#state));
    } catch {
      this.#state.notice = "브라우저 저장소를 사용할 수 없어 현재 화면에서만 진행됩니다.";
    }
    this.#emitChange();
  }

  #emitChange() {
    this.dispatchEvent(new CustomEvent("change", { detail: this.getState() }));
  }
}
