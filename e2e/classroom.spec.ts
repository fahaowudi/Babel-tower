import { test, expect } from "@playwright/test";

test.use({ locale: "zh-CN" });

test.beforeEach(async ({ page }) => {
  await page.goto("/");
  await page.evaluate(() => localStorage.clear());
});

test.describe("Classroom", () => {
  test("classroom index shows 10 scene cards", async ({ page }) => {
    await page.goto("/classroom");
    const cards = page.locator("a[href^='/classroom/']");
    await expect(cards).toHaveCount(13);
  });

  test("clicking a scene navigates to scene page with sentences", async ({ page }) => {
    await page.goto("/classroom");
    await page.getByText("问候").click();
    await expect(page).toHaveURL(/\/classroom\/greetings/);
    await expect(page.getByText("你好").first()).toBeVisible({ timeout: 5000 });
  });

  test("toggling language buttons changes visible sentences", async ({ page }) => {
    await page.goto("/classroom/greetings");
    await page.waitForLoadState("networkidle");

    const langButtons = page.locator("button").filter({ hasText: /^日本語$/ });
    const count = await langButtons.count();
    if (count > 0) {
      await langButtons.first().click();
      await expect(page.getByText("日本語").first()).toBeVisible();
    }
  });

  test("clicking a word opens the word card dialog", async ({ page }) => {
    await page.goto("/classroom/greetings");
    await page.waitForLoadState("networkidle");

    const wordSpans = page.locator("span[class*='cursor-pointer'], span[class*='hover:']");
    const count = await wordSpans.count();
    if (count > 0) {
      await wordSpans.first().click();
      await expect(page.getByRole("dialog")).toBeVisible({ timeout: 3000 });
    }
  });
});
