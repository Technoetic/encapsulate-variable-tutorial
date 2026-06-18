import "./main.css";
import { AppShell } from "./components/app-shell.js";
import { ProgressStore } from "./components/progress-store.js";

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

async function bootstrap() {
  const root = document.querySelector("#app");
  if (!root) {
    throw new Error("App root not found");
  }

  const store = new ProgressStore(window.localStorage, initialState);
  await store.init();
  const app = new AppShell(root, store);
  await app.init();
}

bootstrap().catch((error) => {
  const fallback = document.querySelector("#app");
  if (fallback) {
    fallback.textContent = "화면을 여는 중 문제가 생겼습니다. 새로고침해 주세요.";
  }
  console.error(error);
});
