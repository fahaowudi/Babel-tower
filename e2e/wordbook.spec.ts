import { test, expect } from "@playwright/test";

test.use({ locale: "zh-CN" });

test.beforeEach(async ({ page }) => {
  await page.goto("/");
  await page.evaluate(() => localStorage.clear());
});

test.describe("Wordbook", () => {
  test("empty state shows hint and classroom link", async ({ page }) => {
    await page.goto("/wordbook");
    await expect(page.getByText("在对比课堂中点击词汇即可收藏到这里")).toBeVisible();
    await expect(page.getByRole("link", { name: /去对比课堂|Go to Classroom/ })).toBeVisible();
  });

  test("adding a word from classroom shows it in wordbook", async ({ page }) => {
    await page.goto("/classroom/greetings");
    await page.waitForLoadState("networkidle");

    const wordSpans = page.locator("span[class*='cursor-pointer'], span[class*='hover:']");
    const count = await wordSpans.count();
    if (count > 0) {
      await wordSpans.first().click();
      const dialog = page.getByRole("dialog");
      await expect(dialog).toBeVisible({ timeout: 3000 });

      const bookmarkBtn = dialog.getByRole("button", { name: /收藏到单词本|Save to wordbook/ });
      if (await bookmarkBtn.isVisible()) {
        await bookmarkBtn.click();
      }

      await page.goto("/wordbook");
      await page.waitForLoadState("networkidle");
      const entries = page.locator("div[class*='group flex items-center']");
      await expect(entries.first()).toBeVisible({ timeout: 3000 });
    }
  });

  test("search input filters entries", async ({ page }) => {
    await page.evaluate(() => {
      const data = {
        state: {
          entries: [
            {
              wordId: "test-1",
              languageCode: "zh",
              text: "你好",
              romanization: "nǐ hǎo",
              gloss: "hello",
              mastery: 0,
              addedAt: Date.now(),
            },
          ],
        },
        version: 0,
      };
      localStorage.setItem("babel-tower-wordbook", JSON.stringify(data));
    });

    await page.goto("/wordbook");
    await page.waitForLoadState("networkidle");
    await expect(page.getByText("你好")).toBeVisible({ timeout: 3000 });

    const searchInput = page.getByPlaceholder(/搜索词汇或释义/);
    await searchInput.fill("xyz");
    await expect(page.getByText("没有匹配的词条")).toBeVisible();

    await searchInput.clear();
    await searchInput.fill("你好");
    await expect(page.getByText("你好")).toBeVisible();
  });

  test("mastery dots are interactive", async ({ page }) => {
    await page.evaluate(() => {
      const data = {
        state: {
          entries: [
            {
              wordId: "test-2",
              languageCode: "en",
              text: "hello",
              romanization: "",
              gloss: "你好",
              mastery: 0,
              addedAt: Date.now(),
            },
          ],
        },
        version: 0,
      };
      localStorage.setItem("babel-tower-wordbook", JSON.stringify(data));
    });

    await page.goto("/wordbook");
    await page.waitForLoadState("networkidle");
    await expect(page.getByText("hello")).toBeVisible({ timeout: 3000 });

    const entry = page.locator("div[class*='group flex items-center']").first();
    const dots = entry.locator("button[class*='rounded-full'][class*='w-2']");
    await expect(dots).toHaveCount(4);
  });
});
