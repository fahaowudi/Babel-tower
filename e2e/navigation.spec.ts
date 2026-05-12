import { test, expect } from "@playwright/test";

test.use({ locale: "zh-CN" });

test.beforeEach(async ({ page }) => {
  await page.goto("/");
  await page.evaluate(() => localStorage.clear());
});

test.describe("Navigation", () => {
  test("home page loads with hero and language family cards", async ({ page }) => {
    await page.goto("/");
    await expect(page.getByRole("heading", { name: "重建巴别，从此相通" })).toBeVisible();
    await expect(page.getByText("汉字文化圈")).toBeVisible();
    await expect(page.getByText("印欧语系")).toBeVisible();
  });

  test("CTA button navigates to classroom", async ({ page }) => {
    await page.goto("/");
    await page.getByRole("link", { name: /开始对比学习/ }).click();
    await expect(page).toHaveURL(/\/classroom/);
  });

  test("language family cards navigate to explore pages", async ({ page }) => {
    await page.goto("/");
    await page.getByText("汉字文化圈").click();
    await expect(page).toHaveURL(/\/explore\/sinosphere/);

    await page.goto("/");
    await page.getByText("印欧语系").click();
    await expect(page).toHaveURL(/\/explore\/indo-european/);
  });

  test("nav links switch between pages", async ({ page }) => {
    await page.goto("/");
    await page.getByRole("link", { name: "课堂" }).click();
    await expect(page).toHaveURL(/\/classroom/);

    await page.getByRole("link", { name: "←" }).click();
    await expect(page).toHaveURL(/\//);

    await page.getByRole("link", { name: "单词本" }).click();
    await expect(page).toHaveURL(/\/wordbook/);
  });
});
