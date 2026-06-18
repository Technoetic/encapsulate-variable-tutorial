import { appCases, missionPrompts } from "../data/tutorial.js";
import { createElement } from "../utils/dom.js";
import { classifyMissionChoice, DIRECT_TARGET, GATE_TARGET } from "../utils/interaction-model.js";

export class MissionBoard {
  #store;

  constructor(store) {
    this.#store = store;
  }

  render(state) {
    const answers = state.missionAnswers;
    const promptNodes = missionPrompts.map((prompt) =>
      this.#renderPrompt(prompt, answers[prompt.id]),
    );
    const score = missionPrompts.filter((prompt) => answers[prompt.id] === prompt.target).length;

    return createElement("section", {
      className: "mission-board",
      attributes: { "aria-labelledby": "mission-title" },
      children: [
        createElement("div", {
          className: "section-heading",
          children: [
            createElement("p", { className: "section-heading__eyebrow", text: "판별 미션" }),
            createElement("h2", {
              className: "section-heading__title",
              attributes: { id: "mission-title" },
              text: "이 손길은 어디로 보내야 할까?",
            }),
          ],
        }),
        createElement("p", {
          className: "mission-board__score",
          attributes: { "aria-live": "polite" },
          text: `${score}/${missionPrompts.length}개 상황을 바르게 분류`,
        }),
        createElement("div", { className: "mission-board__grid", children: promptNodes }),
      ],
    });
  }

  #renderPrompt(prompt, answer) {
    const appCase = appCases.find((item) => item.id === prompt.caseId);
    const result = answer ? classifyMissionChoice(prompt, answer) : null;
    const feedback = result
      ? result.correct
        ? `좋아요. ${prompt.feedback}`
        : `다시 볼 지점이 있어요. ${prompt.feedback}`
      : "상황을 읽고 더 안전한 흐름을 고르세요.";

    return createElement("article", {
      className: `mission-card mission-card--${appCase.accent}`,
      children: [
        createElement("div", {
          className: "mission-card__case",
          children: [
            createElement("i", {
              attributes: { "data-lucide": result?.correct ? "badge-check" : "badge-help" },
            }),
            createElement("span", { text: appCase.name }),
          ],
        }),
        createElement("p", { className: "mission-card__prompt", text: prompt.text }),
        createElement("div", {
          className: "mission-card__choices",
          children: [
            this.#choiceButton(prompt.id, DIRECT_TARGET, "직접 만짐", answer),
            this.#choiceButton(prompt.id, GATE_TARGET, "창구 사용", answer),
          ],
        }),
        createElement("p", {
          className: "mission-card__feedback",
          attributes: { "aria-live": "polite" },
          text: feedback,
        }),
      ],
    });
  }

  #choiceButton(promptId, value, label, answer) {
    const button = createElement("button", {
      className: "mission-card__choice",
      attributes: {
        type: "button",
        "aria-pressed": answer === value ? "true" : "false",
      },
      text: label,
    });
    button.addEventListener("click", () => this.#store.answerMission(promptId, value));
    return button;
  }
}
