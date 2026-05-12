import { test, expect } from "@playwright/test";

test.use({ locale: "zh-CN" });

test.beforeEach(async ({ page }) => {
  await page.goto("/");
  await page.evaluate(() => localStorage.clear());
});

test.describe("Explore", () => {
  test("sinosphere page shows language groups", async ({ page }) => {
    await page.goto("/explore/sinosphere");
    await expect(page.getByText("东亚语言群")).toBeVisible();
    await expect(page.getByText("汉语方言")).toBeVisible();
    await expect(page.getByText("中文").first()).toBeVisible();
    await expect(page.getByText("粵語")).toBeVisible();
  });

  test("indo-european page shows language groups", async ({ page }) => {
    await page.goto("/explore/indo-european");
    await expect(page.getByText("Germanic")).toBeVisible();
    await expect(page.getByText("Romance")).toBeVisible();
    await expect(page.getByText("English")).toBeVisible();
    await expect(page.getByText("Deutsch")).toBeVisible();
  });

  test("clicking a language card opens detail dialog", async ({ page }) => {
    await page.goto("/explore/sinosphere");
    await page.waitForLoadState("networkidle");

    const langCard = page.locator("div[class*='cursor-pointer']").first();
    await langCard.click();
    await expect(page.getByRole("dialog")).toBeVisible({ timeout: 3000 });
    await expect(page.getByText(/概述|Summary/)).toBeVisible();
  });
});
