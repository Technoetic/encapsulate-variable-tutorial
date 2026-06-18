import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

test("renders an interactive beginner tutorial without visible code snippets", async ({ page }) => {
  await page.goto("/");

  await expect(page.getByRole("heading", { name: /값이 여기저기/ })).toBeVisible();
  await expect(page.locator("code")).toHaveCount(0);
  await expect(page.locator("pre")).toHaveCount(0);
  await expect(page.getByText("let defaultOwner")).toHaveCount(0);

  await page.getByRole("button", { name: /창구 만들기/ }).click();
  await page
    .getByRole("button", { name: /창구 켜기/ })
    .first()
    .click();
  await expect(page.getByText("보호 창구")).toBeVisible();

  await page.getByRole("button", { name: /사본 보호/ }).click();
  await expect(page.getByText("사본이 밖으로 나감")).toBeVisible();
});

test("supports mission choices and keyboard navigation", async ({ page }) => {
  await page.goto("/");

  await page.getByRole("button", { name: /상황 판별/ }).focus();
  await page.keyboard.press("Enter");
  await expect(page.getByRole("heading", { name: /대중 앱 상황/ })).toBeVisible();

  await page.getByRole("button", { name: "직접 만짐" }).first().click();
  await page.getByRole("button", { name: "창구 사용" }).nth(1).click();
  await expect(page.getByText(/2\/4개 상황/)).toBeVisible();
});

test("has no serious accessibility violations", async ({ page }) => {
  await page.goto("/");

  const results = await new AxeBuilder({ page }).analyze();
  expect(results.violations).toEqual([]);
});
