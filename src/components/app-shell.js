import {
  BadgeCheck,
  BadgeHelp,
  BellRing,
  Check,
  Circle,
  CopyCheck,
  createIcons,
  Eye,
  GitMerge,
  Headphones,
  LockKeyhole,
  MapPin,
  MessageCircle,
  RotateCcw,
  Route,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  SquarePen,
  UnlockKeyhole,
} from "lucide";
import { stages, tutorialMeta } from "../data/tutorial.js";
import { clearElement, createElement } from "../utils/dom.js";
import { StageNavigator } from "./stage-navigator.js";
import { VisualLab } from "./visual-lab.js";

const iconSet = {
  BadgeCheck,
  BadgeHelp,
  BellRing,
  Check,
  Circle,
  CopyCheck,
  Eye,
  GitMerge,
  Headphones,
  LockKeyhole,
  MapPin,
  MessageCircle,
  RotateCcw,
  Route,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  SquarePen,
  UnlockKeyhole,
};

export class AppShell {
  #root;
  #store;
  #navigator;
  #visualLab;

  constructor(root, store) {
    this.#root = root;
    this.#store = store;
    this.#navigator = new StageNavigator(stages, (stageId) => this.#store.setActiveStage(stageId));
    this.#visualLab = new VisualLab(store);
  }

  async init() {
    this.#store.addEventListener("change", (event) => this.#render(event.detail));
    this.#render(this.#store.getState());
  }

  #render(state) {
    clearElement(this.#root);
    this.#root.append(
      createElement("div", {
        className: "app-shell",
        children: [
          this.#renderTopBar(state),
          createElement("div", {
            className: "app-shell__body",
            children: [this.#navigator.render(state), this.#visualLab.render(state)],
          }),
        ],
      }),
    );
    createIcons({ icons: iconSet });
    this.#bindRangeControl();
  }

  #renderTopBar(state) {
    const resetButton = createElement("button", {
      className: "icon-button",
      attributes: { type: "button", "aria-label": "진행 초기화" },
      children: [createElement("i", { attributes: { "data-lucide": "rotate-ccw" } })],
    });
    resetButton.addEventListener("click", () => this.#store.reset());

    return createElement("header", {
      className: "top-bar",
      children: [
        createElement("div", {
          className: "brand-mark",
          children: [
            createElement("span", { className: "brand-mark__symbol", text: "EV" }),
            createElement("div", {
              children: [
                createElement("p", { text: tutorialMeta.title }),
                createElement("span", { text: tutorialMeta.learnerPromise }),
              ],
            }),
          ],
        }),
        createElement("div", {
          className: "top-bar__status",
          children: [
            createElement("span", {
              attributes: { "aria-live": "polite" },
              text: `${state.completedStages.size}/${stages.length} 단계 완료`,
            }),
            resetButton,
          ],
        }),
      ],
    });
  }

  #bindRangeControl() {
    const range = this.#root.querySelector(".range-control input");
    if (!range) {
      return;
    }
    range.addEventListener("input", (event) => {
      this.#store.updateLab({ accessCount: event.target.value });
    });
  }
}
