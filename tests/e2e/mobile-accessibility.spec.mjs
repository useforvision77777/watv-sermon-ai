import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

test("mobile layout has no horizontal overflow at common widths", async ({ page }) => {
  for (const width of [320, 360, 390, 768]) {
    await page.setViewportSize({ width, height: 844 });
    await page.goto("/");
    await expect(page.getByRole("heading", { name: "WATV Sermon AI" })).toBeVisible();
    const dimensions = await page.evaluate(() => ({
      viewport: document.documentElement.clientWidth,
      content: document.documentElement.scrollWidth
    }));
    expect(dimensions.content, `horizontal overflow at ${width}px`).toBeLessThanOrEqual(dimensions.viewport);
  }
});

test("search, clear control, result count, and focus restoration work", async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 800 });
  await page.goto("/");

  const search = page.getByRole("searchbox", { name: "설교 제목으로 검색" });
  await expect(search).toBeVisible();
  await expect(page.getByRole("heading", { name: "하나님의 부르심을 입은 자들" })).toBeVisible();

  await search.fill("존재하지 않는 설교");
  await expect(page.getByText("검색 결과가 없습니다. 다른 제목으로 검색해 보세요.")).toBeVisible();
  await expect(page.locator("#result-count")).toHaveText("0 / 16건");

  const clear = page.getByRole("button", { name: "지우기" });
  await expect(clear).toBeVisible();
  await clear.click();
  await expect(search).toBeFocused();
  await expect(page.getByRole("heading", { name: "하나님의 부르심을 입은 자들" })).toBeVisible();
  await expect(clear).toBeHidden();
});

test("skip link is first keyboard stop and moves to main content", async ({ page }) => {
  await page.goto("/");
  await page.keyboard.press("Tab");
  const skipLink = page.getByRole("link", { name: "본문 바로가기" });
  await expect(skipLink).toBeFocused();
  await expect(skipLink).toHaveAttribute("href", "#main-content");
  await page.keyboard.press("Enter");
  await expect(page.locator("#main-content")).toBeFocused();
});

test("official source link uses HTTPS and safe new-tab attributes", async ({ page }) => {
  await page.goto("/");
  const sourceLink = page.getByRole("link", { name: "WATV 원문 페이지 열기" }).first();
  await expect(sourceLink).toBeVisible();
  const href = await sourceLink.getAttribute("href");
  const url = new URL(href);
  expect(url.protocol).toBe("https:");
  expect(url.hostname).toBe("watv.org");
  await expect(sourceLink).toHaveAttribute("target", "_blank");
  await expect(sourceLink).toHaveAttribute("rel", "noopener noreferrer");
});

test("page has no axe WCAG 2.1 A/AA or best-practice violations", async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 800 });
  await page.goto("/");
  await expect(page.getByRole("heading", { name: "하나님의 부르심을 입은 자들" })).toBeVisible();

  const accessibility = await new AxeBuilder({ page })
    .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "best-practice"])
    .analyze();

  expect(accessibility.violations, JSON.stringify(accessibility.violations, null, 2)).toEqual([]);
});

test("reduced-motion preference disables decorative card animation", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  const animationName = await page.locator(".sermon-card").first().evaluate(element => getComputedStyle(element).animationName);
  expect(animationName).toBe("none");
});

test("metadata load failure is announced accessibly", async ({ page }) => {
  await page.route("**/data/sermons.json", route => route.fulfill({
    status: 503,
    contentType: "application/json",
    body: JSON.stringify({ error: "unavailable" })
  }));
  await page.goto("/");
  await expect(page.getByText("설교 목록을 불러오지 못했습니다. 네트워크 연결을 확인한 뒤 다시 시도해 주세요.")).toBeVisible();
  await expect(page.getByRole("status")).toHaveText("설교 목록을 불러오지 못했습니다.");
});
