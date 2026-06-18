const { chromium } = require("playwright");
const fs = require("node:fs");
const path = require("node:path");

const targets = [
  {
    id: "fowler-encapsulate-variable",
    url: "https://refactoring.com/catalog/encapsulateVariable.html"
  },
  {
    id: "awwwards-interactive",
    url: "https://www.awwwards.com/websites/web-interactive/"
  },
  {
    id: "awwwards-education",
    url: "https://www.awwwards.com/websites/culture-education/"
  },
  {
    id: "mdn-tabs",
    url: "https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Reference/Roles/tab_role"
  },
  {
    id: "mdn-progressbar",
    url: "https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Reference/Roles/progressbar_role"
  }
];

const screenshotDir = path.join("step_archive", "screenshots", "research");
fs.mkdirSync(screenshotDir, { recursive: true });

async function collectTarget(browser, target) {
  const page = await browser.newPage({ viewport: { width: 1440, height: 1100 } });
  await page.goto(target.url, { waitUntil: "domcontentloaded", timeout: 45_000 });
  await page.waitForLoadState("networkidle", { timeout: 20_000 }).catch(() => {});
  const text = await page.evaluate(() => document.body.innerText);
  const rawPath = path.join("step_archive", `research-raw-${target.id}.txt`);
  const shotPath = path.join(screenshotDir, `${target.id}.png`);
  fs.writeFileSync(
    rawPath,
    [
      `source: ${target.url}`,
      `captured_at: ${new Date().toISOString()}`,
      "",
      text
    ].join("\n"),
    "utf8"
  );
  await page.screenshot({ path: shotPath, fullPage: true });
  await page.close();
  return { id: target.id, rawPath, shotPath, url: target.url };
}

(async () => {
  const browser = await chromium.launch({
    executablePath: "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe"
  });
  const results = [];
  for (const target of targets) {
    results.push(await collectTarget(browser, target));
  }
  await browser.close();
  fs.writeFileSync(
    path.join("step_archive", "research-manifest.json"),
    JSON.stringify(results, null, 2),
    "utf8"
  );
})();
