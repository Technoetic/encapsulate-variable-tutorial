import { createElement } from "../utils/dom.js";

export class StageNavigator {
  #stages;
  #onSelect;

  constructor(stages, onSelect) {
    this.#stages = stages;
    this.#onSelect = onSelect;
  }

  render(state) {
    const activeStage = state.activeStage;
    const completedStages = state.completedStages;
    const buttons = this.#stages.map((stage) => {
      const isActive = stage.id === activeStage;
      const isDone = completedStages.has(stage.id);
      const button = createElement("button", {
        className: "stage-nav__button",
        attributes: {
          type: "button",
          "aria-current": isActive ? "step" : "false",
          "data-stage-id": stage.id,
        },
        children: [
          createElement("span", { className: "stage-nav__index", text: stage.eyebrow }),
          createElement("span", { className: "stage-nav__label", text: stage.shortTitle }),
          createElement("i", {
            className: "stage-nav__icon",
            attributes: {
              "data-lucide": isDone ? "check" : "circle",
            },
          }),
        ],
      });

      button.addEventListener("click", () => this.#onSelect(stage.id));
      return button;
    });

    return createElement("nav", {
      className: "stage-nav",
      attributes: { "aria-label": "학습 단계" },
      children: buttons,
    });
  }
}
