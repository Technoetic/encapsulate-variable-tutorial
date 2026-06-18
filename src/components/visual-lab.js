import { appCases, stages } from "../data/tutorial.js";
import { createElement, createSvgElement } from "../utils/dom.js";
import {
  buildSignalLines,
  calculateClarity,
  calculateRisk,
  getCompletionPercent,
} from "../utils/interaction-model.js";
import { MissionBoard } from "./mission-board.js";

const ruleOptions = [
  { id: "read", label: "읽기 문 하나로 모으기", icon: "eye" },
  { id: "write", label: "변경 문에 이유 남기기", icon: "square-pen" },
  { id: "copy", label: "밖에는 사본 건네기", icon: "copy-check" },
  { id: "notify", label: "바뀐 화면에 알리기", icon: "bell-ring" },
];

export class VisualLab {
  #store;
  #missionBoard;

  constructor(store) {
    this.#store = store;
    this.#missionBoard = new MissionBoard(store);
  }

  render(state) {
    const stage = stages.find((item) => item.id === state.activeStage) ?? stages[0];
    const lab = state.lab;
    const score = Object.values(state.missionAnswers).filter(Boolean).length;
    const risk = calculateRisk({
      accessCount: lab.accessCount,
      gateActive: lab.gateActive,
      copyProtected: lab.copyProtected,
      ruleCount: lab.ruleIds.length,
    });
    const clarity = calculateClarity({
      gateActive: lab.gateActive,
      copyProtected: lab.copyProtected,
      ruleCount: lab.ruleIds.length,
      missionScore: score,
    });

    return createElement("main", {
      className: "lab",
      children: [
        this.#renderStageIntro(stage, state),
        createElement("div", {
          className: "lab__workspace",
          children: [
            this.#renderControlPanel(stage, state, risk, clarity),
            this.#renderVisual(stage, state, risk, clarity),
          ],
        }),
        stage.visualMode === "mission" ? this.#missionBoard.render(state) : this.#renderCaseStrip(),
      ],
    });
  }

  #renderStageIntro(stage, state) {
    const completion = getCompletionPercent(state.completedStages, stages.length);

    return createElement("section", {
      className: "hero-band",
      attributes: { "aria-labelledby": "tutorial-title" },
      children: [
        createElement("div", {
          className: "hero-band__copy",
          children: [
            createElement("p", { className: "hero-band__eyebrow", text: `Step ${stage.eyebrow}` }),
            createElement("h1", {
              className: "hero-band__title",
              attributes: { id: "tutorial-title" },
              text: stage.title,
            }),
            createElement("p", { className: "hero-band__summary", text: stage.summary }),
          ],
        }),
        createElement("div", {
          className: "hero-band__progress",
          children: [
            createElement("span", { text: "완주 감각" }),
            createElement("progress", {
              attributes: {
                value: String(completion),
                max: "100",
                "aria-label": "튜토리얼 진행률",
              },
            }),
            createElement("strong", { text: `${completion}%` }),
          ],
        }),
      ],
    });
  }

  #renderControlPanel(stage, state, risk, clarity) {
    const lab = state.lab;

    return createElement("aside", {
      className: "control-panel",
      attributes: { "aria-label": "인터랙션 조작" },
      children: [
        createElement("div", {
          className: "metric-pair",
          children: [
            this.#metric("흔들림", `${risk}%`, risk > 54 ? "high" : "calm"),
            this.#metric("선명도", `${clarity}%`, clarity > 54 ? "calm" : "high"),
          ],
        }),
        createElement("label", {
          className: "range-control",
          children: [
            createElement("span", { text: "직접 만지는 화면 수" }),
            createElement("input", {
              attributes: {
                type: "range",
                min: "1",
                max: "6",
                value: String(lab.accessCount),
                "aria-label": "직접 만지는 화면 수",
              },
            }),
            createElement("strong", { text: `${lab.accessCount}곳` }),
          ],
        }),
        this.#toggleButton("gateActive", lab.gateActive, "창구 켜기", "git-merge"),
        this.#toggleButton("copyProtected", lab.copyProtected, "사본 보호", "shield-check"),
        this.#renderRulePicker(lab.ruleIds),
        this.#primaryAction(stage, state),
      ],
    });
  }

  #renderVisual(stage, state, risk, clarity) {
    const content =
      stage.visualMode === "mission"
        ? this.#renderMissionVisual(state, risk, clarity)
        : this.#renderFlowVisual(stage, state, risk, clarity);

    return createElement("section", {
      className: `visual-stage visual-stage--${stage.visualMode}`,
      attributes: { "aria-label": "추상 시각화" },
      children: content,
    });
  }

  #renderFlowVisual(stage, state, risk, clarity) {
    const lab = state.lab;
    const lines = buildSignalLines(lab.accessCount, lab.gateActive);

    const caseNodes = appCases.map((appCase, index) =>
      createElement("article", {
        className: `app-node app-node--${appCase.accent}`,
        attributes: { style: `--node-index: ${index};` },
        children: [
          createElement("i", { attributes: { "data-lucide": this.#caseIcon(appCase.id) } }),
          createElement("span", { text: appCase.name }),
        ],
      }),
    );

    return [
      createElement("div", {
        className: "flow-map",
        children: [
          createElement("div", {
            className: "flow-map__signals",
            children: [this.#renderSignalLayer(lines)],
          }),
          createElement("div", {
            className: "value-vault",
            children: [
              createElement("i", {
                attributes: {
                  "data-lucide": lab.gateActive ? "lock-keyhole" : "unlock-keyhole",
                },
              }),
              createElement("strong", { text: lab.gateActive ? "보호 창구" : "공유 값" }),
              createElement("span", {
                text: lab.copyProtected ? "사본이 밖으로 나감" : "원본이 밖으로 노출됨",
              }),
            ],
          }),
          createElement("div", { className: "flow-map__nodes", children: caseNodes }),
        ],
      }),
      createElement("div", {
        className: "insight-strip",
        children: [
          createElement("p", { text: stage.focus }),
          createElement("p", {
            text:
              risk > clarity
                ? "흐름이 아직 거칠어요. 창구와 사본 보호를 켜면 값이 덜 흔들립니다."
                : "흐름이 정돈됐어요. 이제 규칙을 창구에 붙일 준비가 됐습니다.",
          }),
        ],
      }),
    ];
  }

  #renderSignalLayer(lines) {
    return createSvgElement("svg", {
      attributes: {
        viewBox: "0 0 100 100",
        preserveAspectRatio: "none",
        "aria-hidden": "true",
        focusable: "false",
      },
      children: lines.map((line) =>
        createSvgElement("path", {
          className: `signal-line signal-line--${line.tension}`,
          attributes: {
            d: this.#signalPath(line.route),
          },
        }),
      ),
    });
  }

  #signalPath(route) {
    return {
      "top-left": "M 31 18 C 34 26, 36 32, 40 39",
      "top-right": "M 69 19 C 66 27, 64 33, 60 39",
      "bottom-left": "M 31 80 C 35 72, 36 66, 40 61",
      "bottom-right": "M 69 79 C 65 71, 64 66, 60 61",
    }[route];
  }

  #renderMissionVisual(_state, risk, clarity) {
    return [
      createElement("div", {
        className: "mission-visual",
        children: [
          createElement("i", { attributes: { "data-lucide": "route" } }),
          createElement("strong", { text: "상황을 읽고 흐름을 분류하세요" }),
          createElement("p", {
            text: `현재 흔들림 ${risk}%, 선명도 ${clarity}%. 모든 상황을 분류하면 마지막 단계가 완료됩니다.`,
          }),
        ],
      }),
    ];
  }

  #renderCaseStrip() {
    return createElement("section", {
      className: "case-strip",
      attributes: { "aria-label": "대중 앱 사례" },
      children: appCases.map((appCase) =>
        createElement("article", {
          className: `case-strip__item case-strip__item--${appCase.accent}`,
          children: [
            createElement("h2", { text: appCase.name }),
            createElement("p", { text: appCase.short }),
            createElement("p", { text: appCase.gatePromise }),
          ],
        }),
      ),
    });
  }

  #renderRulePicker(activeRuleIds) {
    return createElement("div", {
      className: "rule-picker",
      children: [
        createElement("p", { className: "rule-picker__title", text: "창구에 붙일 규칙" }),
        createElement("div", {
          className: "rule-picker__grid",
          children: ruleOptions.map((rule) => {
            const active = activeRuleIds.includes(rule.id);
            const button = createElement("button", {
              className: "rule-picker__button",
              attributes: {
                type: "button",
                "aria-pressed": active ? "true" : "false",
              },
              children: [
                createElement("i", { attributes: { "data-lucide": rule.icon } }),
                createElement("span", { text: rule.label }),
              ],
            });
            button.addEventListener("click", () => this.#toggleRule(rule.id, activeRuleIds));
            return button;
          }),
        }),
      ],
    });
  }

  #primaryAction(stage, state) {
    const button = createElement("button", {
      className: "primary-action",
      attributes: { type: "button" },
      children: [
        createElement("i", { attributes: { "data-lucide": "sparkles" } }),
        createElement("span", { text: stage.actionLabel }),
      ],
    });

    button.addEventListener("click", () => {
      if (stage.visualMode === "gate") {
        this.#store.updateLab({ gateActive: true });
      }
      if (stage.visualMode === "copy") {
        this.#store.updateLab({ copyProtected: true });
      }
      if (stage.visualMode === "rules" && state.lab.ruleIds.length < ruleOptions.length) {
        this.#store.updateLab({ ruleIds: ruleOptions.map((rule) => rule.id) });
      }
      this.#store.completeStage(stage.id);
    });

    return button;
  }

  #metric(label, value, tone) {
    return createElement("div", {
      className: `metric metric--${tone}`,
      children: [createElement("span", { text: label }), createElement("strong", { text: value })],
    });
  }

  #toggleButton(stateKey, isActive, label, icon) {
    const button = createElement("button", {
      className: "switch-button",
      attributes: { type: "button", "aria-pressed": isActive ? "true" : "false" },
      children: [
        createElement("i", { attributes: { "data-lucide": icon } }),
        createElement("span", { text: label }),
        createElement("b", { text: isActive ? "켜짐" : "꺼짐" }),
      ],
    });
    button.addEventListener("click", () => this.#store.updateLab({ [stateKey]: !isActive }));
    return button;
  }

  #toggleRule(ruleId, activeRuleIds) {
    const next = activeRuleIds.includes(ruleId)
      ? activeRuleIds.filter((item) => item !== ruleId)
      : [...activeRuleIds, ruleId];
    this.#store.updateLab({ ruleIds: next });
  }

  #caseIcon(caseId) {
    return {
      messenger: "message-circle",
      shop: "shopping-bag",
      delivery: "map-pin",
      streaming: "headphones",
    }[caseId];
  }
}
