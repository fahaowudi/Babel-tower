import { test, expect } from "@playwright/test";

test.use({ locale: "zh-CN" });

test.beforeEach(async ({ page }) => {
  await page.goto("/");
  await page.evaluate(() => localStorage.clear());
});

test.describe("Language switching", () => {
  test("switching to English updates UI text", async ({ page }) => {
    await page.goto("/");
    await expect(page.getByRole("heading", { name: "重建巴别，从此相通" })).toBeVisible();

    await page.getByRole("button", { name: "EN" }).click();
    await expect(page.getByRole("heading", { name: "Rebuild Babel, Reconnect All" })).toBeVisible();
    await expect(page.getByText("Start Learning")).toBeVisible();
  });

  test("switching back to Chinese updates UI text", async ({ page }) => {
    await page.goto("/");
    await page.getByRole("button", { name: "EN" }).click();
    await expect(page.getByRole("heading", { name: "Rebuild Babel, Reconnect All" })).toBeVisible();

    await page.getByRole("button", { name: "中" }).click();
    await expect(page.getByRole("heading", { name: "重建巴别，从此相通" })).toBeVisible();
    await expect(page.getByText("开始对比学习")).toBeVisible();
  });
});
